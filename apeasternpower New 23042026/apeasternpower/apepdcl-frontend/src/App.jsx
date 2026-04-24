import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AuthBootstrap from './components/layout/AuthBootstrap';
import ProtectedRoute from './components/layout/ProtectedRoute';
import ChatWidget from './components/ui/ChatWidget';

const AdminDashboard    = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminAnalytics    = lazy(() => import('./pages/admin/AdminAnalytics'));
const AdminServices     = lazy(() => import('./pages/admin/AdminServices'));
const AdminSystemHealth = lazy(() => import('./pages/admin/AdminSystemHealth'));
const AdminConfig       = lazy(() => import('./pages/admin/AdminConfig'));

// Lazy-loaded pages
const Home         = lazy(() => import('./pages/public/Home'));
const BillFetch    = lazy(() => import('./pages/public/BillFetch'));
const LoginLT      = lazy(() => import('./pages/auth/LoginLT'));
const LoginHT      = lazy(() => import('./pages/auth/LoginHT'));
const RegisterLT   = lazy(() => import('./pages/auth/RegisterLT'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const HomeLT       = lazy(() => import('./pages/lt/HomeLT'));
const LTLayout         = lazy(() => import('./pages/lt/LTLayout'));
const LTBills          = lazy(() => import('./pages/lt/LTBills'));
const LTPayments       = lazy(() => import('./pages/lt/LTPayments'));
const LTComplaints     = lazy(() => import('./pages/lt/LTComplaints'));
const LTEBill          = lazy(() => import('./pages/lt/LTEBill'));
const LTSettings       = lazy(() => import('./pages/lt/LTSettings'));
const LTPrepaid        = lazy(() => import('./pages/lt/LTPrepaid'));
const CSCHome          = lazy(() => import('./pages/csc/CSCHome'));
const DDOHome          = lazy(() => import('./pages/ddo/DDOHome'));
const LoadChange       = lazy(() => import('./pages/customers/LoadChange'));
const HomeHT           = lazy(() => import('./pages/ht/HomeHT'));
const HTLayout         = lazy(() => import('./pages/ht/HTLayout'));
const HTBills          = lazy(() => import('./pages/ht/HTBills'));
const HTConsumption    = lazy(() => import('./pages/ht/HTConsumption'));
const HTLoadProfile    = lazy(() => import('./pages/ht/HTLoadProfile'));
const HTPayments       = lazy(() => import('./pages/ht/HTPayments'));
const HTSettings       = lazy(() => import('./pages/ht/HTSettings'));
const AdminLayout      = lazy(() => import('./pages/admin/AdminLayout'));
const AdminUsers       = lazy(() => import('./pages/admin/AdminUsers'));
const AdminTransactions = lazy(() => import('./pages/admin/AdminTransactions'));
const AdminComplaints  = lazy(() => import('./pages/admin/AdminComplaints'));
const CGRFHome     = lazy(() => import('./pages/cgrf/CGRFHome'));
const CGRFComplaintForm = lazy(() => import('./pages/public/CGRF'));
const CGRFStatus   = lazy(() => import('./pages/cgrf/CGRFStatus'));
const PFAGrievance = lazy(() => import('./pages/public/PFAGrievance'));
const About        = lazy(() => import('./pages/public/About'));
const Contacts     = lazy(() => import('./pages/public/Contacts'));
const Reports      = lazy(() => import('./pages/public/Reports'));
const Policies     = lazy(() => import('./pages/public/Policies'));
const NewConnection = lazy(() => import('./pages/customers/NewConnection'));
const SolarRegistration = lazy(() => import('./pages/customers/SolarRegistration'));
const ComplaintRegistration = lazy(() => import('./pages/customers/ComplaintRegistration'));
const ServiceStatus = lazy(() => import('./pages/customers/ServiceStatus'));
const MapScnoMobile = lazy(() => import('./pages/customers/MapScnoMobile'));
const Tenders       = lazy(() => import('./pages/public/Tenders'));
const OutageStatus  = lazy(() => import('./pages/public/OutageStatus'));
const VendorPortal  = lazy(() => import('./pages/public/VendorPortal'));
const Regulatory    = lazy(() => import('./pages/public/Regulatory'));
const EoDB          = lazy(() => import('./pages/public/EoDB'));
const RTI           = lazy(() => import('./pages/public/RTI'));
const MaterialRates = lazy(() => import('./pages/public/MaterialRates'));
const Standardization = lazy(() => import('./pages/public/Standardization'));
const SafetyTips    = lazy(() => import('./pages/public/SafetyTips'));
const EnergySavings = lazy(() => import('./pages/public/EnergySavings'));
const Downloads     = lazy(() => import('./pages/public/Downloads'));
const Achievements  = lazy(() => import('./pages/public/Achievements'));
const Vision        = lazy(() => import('./pages/public/Vision'));
const CSR           = lazy(() => import('./pages/public/CSR'));
const Careers       = lazy(() => import('./pages/public/Careers'));
const Training      = lazy(() => import('./pages/public/Training'));
const Engineering   = lazy(() => import('./pages/public/Engineering'));
const DistrictMap   = lazy(() => import('./pages/public/DistrictMap'));
const ProjectReports = lazy(() => import('./pages/public/ProjectReports'));
const TechnicalHub  = lazy(() => import('./pages/public/TechnicalHub'));
const PaymentOptions = lazy(() => import('./pages/public/PaymentOptions'));
const PaymentResult  = lazy(() => import('./pages/payment/PaymentResult'));
const FinanceResources = lazy(() => import('./pages/public/FinanceResources'));
const Sitemap       = lazy(() => import('./pages/public/Sitemap'));

const VizagContact        = lazy(() => import('./pages/public/contacts/VizagContact'));
const SrikakulamContact   = lazy(() => import('./pages/public/contacts/SrikakulamContact'));
const EluruContact        = lazy(() => import('./pages/public/contacts/EluruContact'));
const RajahmundryContact  = lazy(() => import('./pages/public/contacts/RajahmundryContact'));
const VizianagaramContact = lazy(() => import('./pages/public/contacts/VizianagaramContact'));
const UgcContact          = lazy(() => import('./pages/public/contacts/UgcContact'));

// Loading fallback
function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      flexDirection: 'column',
      gap: '16px',
    }}>
      <div style={{
        width: '40px', height: '40px',
        border: '3px solid #e0e0e0',
        borderTop: '3px solid #0f62fe',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <p style={{ color: '#525252', fontSize: '0.875rem' }}>Loading...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// 404 page
function NotFound() {
  return (
    <div className="page-header" style={{ minHeight: '50vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <p className="text-label" style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '8px' }}>Error 404</p>
        <h1 style={{ fontSize: '3rem', fontWeight: 300, marginBottom: '16px' }}>Page Not Found</h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '32px' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a href="/" className="btn btn-ghost">← Return to Home</a>
      </div>
    </div>
  );
}

// Coming soon placeholder for unbuilt pages
function ComingSoon({ title }) {
  return (
    <div style={{ padding: '80px 0', textAlign: 'center' }}>
      <div className="container">
        <p className="text-label text-primary" style={{ marginBottom: '8px' }}>Under Development</p>
        <h1 className="text-h2" style={{ marginBottom: '16px' }}>{title}</h1>
        <p className="text-muted">This section is being built. Check back soon.</p>
      </div>
    </div>
  );
}

function PublicLayout() {
  return (
    <>
      <Header />
      <main style={{ minHeight: 'calc(100vh - 200px)' }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public */}
            <Route path="/"          element={<Home />} />
            <Route path="/bill-fetch" element={<BillFetch />} />
            <Route path="/cgrf"      element={<CGRFHome />} />
            <Route path="/cgrf/complaint" element={<CGRFComplaintForm />} />
            <Route path="/cgrf/status"    element={<CGRFStatus />} />
            <Route path="/pfa"       element={<PFAGrievance />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/material-rates" element={<MaterialRates />} />
            <Route path="/standardization" element={<Standardization />} />
            <Route path="/safety-tips" element={<SafetyTips />} />
            <Route path="/energy-savings" element={<EnergySavings />} />
            <Route path="/new-connection" element={<NewConnection />} />
            <Route path="/solar-registration" element={<SolarRegistration />} />
            <Route path="/complaint-registration" element={<ComplaintRegistration />} />
            <Route path="/service-status" element={<ServiceStatus />} />
            <Route path="/map-scno" element={<MapScnoMobile />} />
            <Route path="/contacts"  element={<Contacts />} />
            <Route path="/contacts/vizag" element={<VizagContact />} />
            <Route path="/contacts/srikakulam" element={<SrikakulamContact />} />
            <Route path="/contacts/eluru" element={<EluruContact />} />
            <Route path="/contacts/rajahmundry" element={<RajahmundryContact />} />
            <Route path="/contacts/vizianagaram" element={<VizianagaramContact />} />
            <Route path="/contacts/ugc" element={<UgcContact />} />
            <Route path="/about"     element={<About />} />
            <Route path="/reports"   element={<Reports />} />
            <Route path="/policies"  element={<Policies />} />
            <Route path="/tenders"   element={<Tenders />} />
            <Route path="/outages"   element={<OutageStatus />} />
            <Route path="/vendors"   element={<VendorPortal />} />
            <Route path="/regulatory" element={<Regulatory />} />
            <Route path="/eodb"       element={<EoDB />} />
            <Route path="/rti"        element={<RTI />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/vision"       element={<Vision />} />
            <Route path="/csr"          element={<CSR />} />
            <Route path="/careers"      element={<Careers />} />
            <Route path="/training"     element={<Training />} />
            <Route path="/engineering"  element={<Engineering />} />
            <Route path="/district-map" element={<DistrictMap />} />
            <Route path="/project-reports" element={<ProjectReports />} />
            <Route path="/technical-hub" element={<TechnicalHub />} />
            <Route path="/payment-options" element={<PaymentOptions />} />
            <Route path="/payment/result"  element={<PaymentResult />} />
            <Route path="/load-change"     element={<LoadChange />} />
            <Route path="/finance-resources" element={<FinanceResources />} />
            <Route path="/sitemap"       element={<Sitemap />} />
            {/* Auth */}
            <Route path="/login"    element={<LoginLT />} />
            <Route path="/login-ht" element={<LoginHT />} />
            <Route path="/register" element={<RegisterLT />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <ChatWidget />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AuthBootstrap />
      <Routes>
        {/* Admin routes */}
        <Route element={<ProtectedRoute allowedTypes={['ADMIN', 'SUPER_ADMIN']} redirectTo="/login" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin/users"        element={<AdminUsers />} />
            <Route path="/admin/transactions" element={<AdminTransactions />} />
            <Route path="/admin/complaints"   element={<AdminComplaints />} />
            <Route path="/admin/services"     element={<AdminServices />} />
            <Route path="/admin/analytics"    element={<AdminAnalytics />} />
            <Route path="/admin/system"       element={<AdminSystemHealth />} />
            <Route path="/admin/config"       element={<AdminConfig />} />
          </Route>
        </Route>

        {/* Full-screen authenticated routes (own layout with sidebar) */}
        <Route element={<ProtectedRoute allowedTypes={['APNACSC', 'DEPTCSC']} redirectTo="/login" />}>
          <Route path="/csc"         element={<CSCHome />} />
          <Route path="/csc/history" element={<CSCHome />} />
          <Route path="/csc/topup"   element={<CSCHome />} />
        </Route>
        <Route element={<ProtectedRoute allowedTypes={['DDO']} redirectTo="/login" />}>
          <Route path="/ddo"         element={<DDOHome />} />
          <Route path="/ddo/process" element={<DDOHome />} />
          <Route path="/ddo/reports" element={<DDOHome />} />
        </Route>
        <Route element={<ProtectedRoute allowedTypes={['LT', 'DDO', 'DEPTCSC', 'APNACSC']} />}>
          <Route element={<LTLayout />}>
            <Route path="/home-lt"       element={<HomeLT />} />
            <Route path="/lt/bills"      element={<LTBills />} />
            <Route path="/lt/payments"   element={<LTPayments />} />
            <Route path="/lt/complaints" element={<LTComplaints />} />
            <Route path="/lt/ebill"      element={<LTEBill />} />
            <Route path="/lt/settings"   element={<LTSettings />} />
            <Route path="/lt/prepaid"    element={<LTPrepaid />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute allowedTypes={['HT']} redirectTo="/login-ht" />}>
          <Route path="/home-ht" element={<HomeHT />} />
          <Route element={<HTLayout />}>
            <Route path="/ht/bills"       element={<HTBills />} />
            <Route path="/ht/consumption" element={<HTConsumption />} />
            <Route path="/ht/load-profile" element={<HTLoadProfile />} />
            <Route path="/ht/payments"    element={<HTPayments />} />
            <Route path="/ht/settings"    element={<HTSettings />} />
          </Route>
        </Route>
        <Route path="/home" element={<Navigate to="/" replace />} />
        {/* All public routes via layout wrapper */}
        <Route path="*" element={<PublicLayout />} />
      </Routes>
    </Suspense>
  );
}

function _OldApp() {
  return (
    <>
      <Header />
      <main style={{ minHeight: 'calc(100vh - 200px)' }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public */}
            <Route path="/"          element={<Home />} />
            <Route path="/bill-fetch" element={<BillFetch />} />
            <Route path="/cgrf"      element={<CGRFHome />} />
            <Route path="/cgrf/complaint" element={<CGRFComplaintForm />} />
            <Route path="/cgrf/status"    element={<CGRFStatus />} />
            <Route path="/pfa"       element={<PFAGrievance />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/material-rates" element={<MaterialRates />} />
            <Route path="/standardization" element={<Standardization />} />
            <Route path="/safety-tips" element={<SafetyTips />} />
            <Route path="/energy-savings" element={<EnergySavings />} />
            <Route path="/new-connection" element={<NewConnection />} />
            <Route path="/solar-registration" element={<SolarRegistration />} />
            <Route path="/complaint-registration" element={<ComplaintRegistration />} />
            <Route path="/service-status" element={<ServiceStatus />} />
            <Route path="/contacts"  element={<Contacts />} />
            <Route path="/about"     element={<About />} />
            <Route path="/reports"   element={<Reports />} />
            <Route path="/policies"  element={<Policies />} />
            <Route path="/tenders"   element={<Tenders />} />
            <Route path="/outages"   element={<OutageStatus />} />
            <Route path="/vendors"   element={<VendorPortal />} />
            <Route path="/regulatory" element={<Regulatory />} />
            <Route path="/eodb"       element={<EoDB />} />
            <Route path="/rti"        element={<RTI />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/vision"       element={<Vision />} />
            <Route path="/csr"          element={<CSR />} />
            <Route path="/careers"      element={<Careers />} />
            <Route path="/training"     element={<Training />} />
            <Route path="/engineering"  element={<Engineering />} />
            <Route path="/district-map" element={<DistrictMap />} />
            <Route path="/project-reports" element={<ProjectReports />} />
            <Route path="/technical-hub" element={<TechnicalHub />} />
            <Route path="/payment-options" element={<PaymentOptions />} />
            <Route path="/finance-resources" element={<FinanceResources />} />
            <Route path="/sitemap"       element={<Sitemap />} />

            {/* Auth */}
            <Route path="/login"    element={<LoginLT />} />
            <Route path="/login-ht" element={<LoginHT />} />

            {/* Protected LT routes */}
            <Route element={<ProtectedRoute allowedTypes={['LT', 'DDO', 'DEPTCSC', 'APNACSC']} />}>
              <Route path="/home-lt" element={<HomeLT />} />
              <Route path="/lt/payment" element={<ComingSoon title="Online Payment" />} />
              <Route path="/lt/complaints" element={<ComingSoon title="Register Complaint" />} />
              <Route path="/lt/ebill" element={<ComingSoon title="E-Bill Registration" />} />
            </Route>

            {/* Protected HT routes */}
            <Route element={<ProtectedRoute allowedTypes={['HT']} redirectTo="/login-ht" />}>
              <Route path="/home-ht" element={<HomeHT />} />
            </Route>

            {/* Fallbacks */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
