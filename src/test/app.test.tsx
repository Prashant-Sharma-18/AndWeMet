import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import { HomePage } from '../pages/HomePage';
import { SurveyPage } from '../pages/SurveyPage';
import { FaqPage } from '../pages/FaqPage';
import { InfluencerPage } from '../pages/InfluencerPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PackagesPage } from '../pages/PackagesPage';
import { InfluencerPortalPage } from '../pages/InfluencerPortalPage';
import { AdminPage } from '../pages/AdminPage';
import { AuthModal } from '../components/AuthModal';
import { Navbar } from '../components/Navbar';
import { MobileBottomNav } from '../components/MobileBottomNav';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <AppProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </AppProvider>,
  );
}

describe('KindredVow React App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('opens AuthModal on Signup tab when Register Here is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <HomePage />
        <AuthModal />
      </>,
    );

    await user.click(screen.getByRole('button', { name: /register here/i }));
    expect(screen.getByRole('button', { name: /create your account/i })).toBeInTheDocument();
    const pwdInput = screen.getByLabelText(/password/i);
    expect(pwdInput).toHaveAttribute('type', 'password');
  });

  it('validates SurveyPage Step 1 before advancing to Step 2', async () => {
    const user = userEvent.setup();
    renderWithProviders(<SurveyPage />);

    // Ensure no premature success popup on load
    expect(screen.queryByText(/thank you for completing the survey/i)).not.toBeInTheDocument();

    // Try clicking Next with empty fields
    await user.click(screen.getByRole('button', { name: /next/i }));
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();

    // Fill Step 1 and advance
    await user.type(screen.getByLabelText(/your email id/i), 'test@KindredVow.com');
    await user.selectOptions(screen.getByLabelText(/current marital status/i), 'Single (Never Married)');
    await user.selectOptions(screen.getByLabelText(/city of residence/i), 'Bengaluru');
    await user.selectOptions(screen.getByLabelText(/profession/i), 'Technology / Engineering');
    await user.click(screen.getByLabelText('Male'));

    await user.click(screen.getByRole('button', { name: /next/i }));
    expect(screen.getByText(/preferences & expectations/i)).toBeInTheDocument();
  });

  it('shows conditional divorce fields in FaqPage when Divorced is selected', async () => {
    const user = userEvent.setup();
    renderWithProviders(<FaqPage />);

    expect(screen.queryByPlaceholderText(/city of divorce filing/i)).not.toBeInTheDocument();
    const maritalSelect = screen.getByDisplayValue('Marital Status');
    await user.selectOptions(maritalSelect, 'Divorced');

    expect(screen.getByPlaceholderText(/city of divorce filing/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/year of filing divorce/i)).toBeInTheDocument();
  });

  it('does not show hardcoded error message on InfluencerPage initial load', () => {
    renderWithProviders(<InfluencerPage />);
    expect(screen.queryByText(/enter the name/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/please enter your name/i)).not.toBeInTheDocument();
  });

  it('allows signing in as Demo Member and viewing curated matches in DashboardPage', async () => {
    const user = userEvent.setup();
    renderWithProviders(<DashboardPage />);

    await user.click(screen.getByRole('button', { name: /try demo member/i }));
    expect(screen.getByText(/recommended for you/i)).toBeInTheDocument();
    expect(screen.getByText(/meera nair/i)).toBeInTheDocument();
  });

  it('opens and closes Discover and Resources megamenus in Navbar', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Navbar />);

    const discoverBtn = screen.getByRole('button', { name: /discover/i });
    await user.click(discoverBtn);
    expect(screen.getByRole('region', { name: /discover menu/i })).toBeInTheDocument();
    expect(screen.getByText(/join 6,400\+ verified members/i)).toBeInTheDocument();

    const resourcesBtn = screen.getByRole('button', { name: /resources/i });
    await user.click(resourcesBtn);
    expect(screen.queryByRole('region', { name: /discover menu/i })).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: /resources menu/i })).toBeInTheDocument();
  });

  it('opens checkout modal on PackagesPage for signed-in user', async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      'awm_user_session',
      JSON.stringify({ firstName: 'Demo', lastName: 'Member', email: 'demo@KindredVow.com' }),
    );
    renderWithProviders(<PackagesPage />);

    await user.click(screen.getByRole('button', { name: /choose gold concierge/i }));
    expect(screen.getByText(/confirm gold concierge plan/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /confirm & activate plan/i })).toBeInTheDocument();
  });

  it('shows Why You Matched and allows blocking/reporting a match in DashboardPage', async () => {
    const user = userEvent.setup();
    renderWithProviders(<DashboardPage />);

    await user.click(screen.getByRole('button', { name: /try demo member/i }));
    expect(screen.getAllByText(/why you matched/i).length).toBeGreaterThan(0);

    await user.click(screen.getByRole('button', { name: /block and report vikramaditya rao/i }));
    expect(screen.queryByText(/vikramaditya rao/i)).not.toBeInTheDocument();
  });

  it('loads InfluencerPortalPage referral stats and logs a new invite', async () => {
    const user = userEvent.setup();
    renderWithProviders(<InfluencerPortalPage />);

    expect(await screen.findByText(/your unique referral link/i)).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText(/friend's name/i), 'Aditi R.');
    await user.click(screen.getByRole('button', { name: /invite/i }));
    expect(await screen.findByText('Aditi R.')).toBeInTheDocument();
  });

  it('blocks non-admin and allows Demo Admin to approve KYC verification in AdminPage', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AdminPage />);

    expect(screen.getByText(/admin access required/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /sign in as demo admin/i }));

    expect(await screen.findByText('demo@KindredVow.com')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /approve/i }));
    expect(await screen.findByText('verified')).toBeInTheDocument();
  });

  it('opens multi-photo gallery and Video Intro Call modal in DashboardPage', async () => {
    const user = userEvent.setup();
    renderWithProviders(<DashboardPage />);

    await user.click(screen.getByRole('button', { name: /try demo member/i }));

    // Open Meera Nair's multi-photo gallery
    await user.click(screen.getByRole('button', { name: /view 3 photos of meera nair/i }));
    expect(screen.getByText(/meera nair's photos \(1\/3\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /next photo/i }));
    expect(screen.getByText(/meera nair's photos \(2\/3\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /close gallery/i }));

    // Switch to Messages and launch Video Intro Call
    await user.click(screen.getByRole('button', { name: /messages \(1\)/i }));
    await user.click(screen.getByRole('button', { name: /video intro call/i }));
    expect(screen.getByText(/private audio\/video intro/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /end video call/i }));
    expect(screen.queryByText(/private audio\/video intro/i)).not.toBeInTheDocument();
  });

  it('renders MobileBottomNav tabs and opens AuthModal on Account tap when logged out', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <MobileBottomNav />
        <AuthModal />
      </>,
    );

    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /matches/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /survey/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /journal/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /account/i }));
    expect(screen.getByRole('button', { name: /secure login/i })).toBeInTheDocument();
  });

  it('supports Deck view, Voice Intro toggle, Date Invite, and Safety Check-In in DashboardPage', async () => {
    const user = userEvent.setup();
    renderWithProviders(<DashboardPage />);

    await user.click(screen.getByRole('button', { name: /try demo member/i }));

    // Toggle Voice Intro
    await user.click(screen.getByRole('button', { name: /play voice intro for meera nair/i }));
    expect(screen.getByRole('button', { name: /pause voice intro for meera nair/i })).toBeInTheDocument();

    // Switch to Deck view
    await user.click(screen.getByRole('button', { name: /deck/i }));
    expect(screen.getByText('1 / 4')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /next card/i }));
    expect(screen.getByText('2 / 4')).toBeInTheDocument();

    // Switch to Messages and test Date Invite + Safety Check-In
    await user.click(screen.getByRole('button', { name: /messages \(1\)/i }));
    await user.click(screen.getByRole('button', { name: /suggest date/i }));
    await user.type(screen.getByLabelText(/^date$/i), '2026-12-20');
    await user.click(screen.getByRole('button', { name: /send date invite/i }));
    expect(await screen.findByText(/date invite \(coffee meetup\): 2026-12-20/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /safety check-in/i }));
    await user.type(screen.getByLabelText(/trusted contact name/i), 'Ananya');
    await user.type(screen.getByLabelText(/10-digit mobile number/i), '9876543210');
    await user.click(screen.getByRole('button', { name: /activate safety check-in/i }));
    expect(screen.getByText(/safety check-in active with/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /i'm safe/i }));
    expect(screen.queryByText(/safety check-in active with/i)).not.toBeInTheDocument();
  });
});
