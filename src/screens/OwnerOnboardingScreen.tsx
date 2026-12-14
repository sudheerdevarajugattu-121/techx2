import React, { useState } from 'react';
import { CAR_SUV_IMG } from '../data/fleetData';
import { FuelType } from '../types/fleet';
import { useTechx } from '../context/TechxContext';
import { VehicleImage } from '../components/VehicleImage';

const STANDARD_MODELS = [
  'Innova Crysta',
  'Ertiga',
  'Swift',
  'Creta',
  'Aura',
  'XUV700',
  'XUV500',
  'Scorpio',
  'Kia Sonet',
  'XL6',
  'Punch',
];

export const OwnerOnboardingScreen: React.FC = () => {
  const { submitOnboardingVehicle, navigate } = useTechx();

  const [modeTab, setModeTab] = useState<'onboard' | 'signin'>('onboard');
  const [ownerName, setOwnerName] = useState('Vikram Patil');
  const [ownerEmail, setOwnerEmail] = useState('vikram.patil.fleet@gmail.com');
  const [countryCode, setCountryCode] = useState('+91');
  const [ownerPhone, setOwnerPhone] = useState('9820177430');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [otpError, setOtpError] = useState('');

  const [plateNumber, setPlateNumber] = useState('MH 12 TX 4589');
  const [vehicleModel, setVehicleModel] = useState('Innova Crysta');
  const [customModel, setCustomModel] = useState('');
  const [capacity, setCapacity] = useState(7);
  const [fuel, setFuel] = useState<FuelType>('Diesel');
  const [modelYear, setModelYear] = useState(2024);
  const [chauffeurName, setChauffeurName] = useState('Rajesh Shinde');
  const [licenseNo, setLicenseNo] = useState('MH12 20190048210');

  const [rcFileName, setRcFileName] = useState('');
  const [carPicCount, setCarPicCount] = useState(0);
  const [previewImg, setPreviewImg] = useState(CAR_SUV_IMG);
  const [insFileName, setInsFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [signinIdentity, setSigninIdentity] = useState('+91 98201 77430');
  const [signinPw, setSigninPw] = useState('');

  const displayModel =
    vehicleModel === 'other' ? customModel.trim() || 'New Custom Vehicle' : vehicleModel;

  const handleVerifyOtp = () => {
    if (otpInput.trim().length !== 6) {
      setOtpError('Please enter the 6-digit SMS OTP sent to your mobile.');
      return;
    }
    setOtpError('');
    setPhoneVerified(true);
  };

  const handleSubmitOnboarding = () => {
    submitOnboardingVehicle({
      badgeLabel: vehicleModel === 'other' ? 'NEW MODEL SUBMISSION' : 'OWNER VEHICLE SUBMISSION',
      plateNumber: plateNumber.toUpperCase() || 'MH 12 TX 4589',
      vehicleName: displayModel,
      fuel,
      seats: capacity,
      bags: Math.max(2, Math.min(capacity, 4)),
      ac: 'Dual AC',
      ownerName: ownerName.trim() || 'Vikram Patil',
      ownerPhone: `${countryCode} ${ownerPhone.trim()}`,
      rcFileName: rcFileName || `RC_${plateNumber.replace(/\s+/g, '_')}.pdf`,
      photoCountLabel: carPicCount > 0 ? `${carPicCount} Car Photos` : '3 Car Photos',
      insuranceLabel: insFileName ? `Ins: ${insFileName}` : 'Insurance Valid 2027',
      rate: capacity > 10 ? 35 : 22,
      minKm: capacity > 10 ? 250 : 180,
      category: capacity > 10 ? 'bus' : 'car',
      img: previewImg,
    });
    setSubmitted(true);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Car Owner Login & Complete Vehicle Onboarding Form */}
      <section className="lg:col-span-8 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 md:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div>
            <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
              For Rent · Car Owner Access
            </span>
            <h1 className="font-headline text-2xl font-bold text-dark-on-surface mt-1">
              Car Owner Login &amp; Vehicle Registration
            </h1>
          </div>
          <div role="tablist" aria-label="Car Owner Auth Mode" className="inline-flex rounded bg-dark-surface-container-lowest p-1 border border-dark-outline-variant">
            <button
              type="button"
              role="tab"
              aria-selected={modeTab === 'onboard'}
              onClick={() => setModeTab('onboard')}
              className={`px-4 py-1.5 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                modeTab === 'onboard'
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              Register &amp; Upload Docs
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modeTab === 'signin'}
              onClick={() => setModeTab('signin')}
              className={`px-4 py-1.5 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                modeTab === 'signin'
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              Owner Sign In
            </button>
          </div>
        </div>

        {/* TAB 1: New Car Owner Registration & Complete Document Upload */}
        {modeTab === 'onboard' && (
          <div className="flex flex-col gap-6">
            {/* Section 1: Owner Identity & Phone Verification */}
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-4 md:p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">
                    person_check
                  </span>
                  <h2 className="font-headline text-lg font-bold text-dark-on-surface">
                    1. Owner Details &amp; Phone OTP Verification
                  </h2>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-xs font-semibold font-label whitespace-nowrap ${
                    phoneVerified
                      ? 'bg-success/20 text-success'
                      : 'bg-dark-surface-container-high text-dark-on-surface-variant'
                  }`}
                >
                  {phoneVerified ? 'Phone Verified' : 'Phone Unverified'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Owner full name</span>
                  <input
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Matches RC & Aadhaar/PAN"
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Gmail address</span>
                  <input
                    type="email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder="owner@gmail.com"
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
                <label className="flex flex-col gap-1 flex-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">
                    Mobile number (for Trip Alerts &amp; OTP)
                  </span>
                  <div className="flex gap-2">
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="rounded bg-dark-surface-container border border-dark-outline-variant px-3 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    >
                      <option value="+91">+91 (IN)</option>
                      <option value="+971">+971 (AE)</option>
                    </select>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="flex-1 rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </div>
                </label>
                <button
                  type="button"
                  onClick={() => setOtpSent(true)}
                  className="px-5 py-2.5 rounded bg-dark-secondary-container text-dark-on-secondary-container font-label text-sm font-semibold hover:bg-dark-primary hover:text-dark-on-primary transition-colors whitespace-nowrap cursor-pointer"
                >
                  Send SMS OTP
                </button>
              </div>

              {otpSent && !phoneVerified && (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-dark-outline-variant">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit OTP (demo: 551920)"
                    className="flex-1 rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface tracking-widest focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setOtpInput('551920')}
                    className="px-3 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-primary font-mono text-xs cursor-pointer"
                  >
                    Fill Demo
                  </button>
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="px-5 py-2 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary whitespace-nowrap cursor-pointer"
                  >
                    Verify Mobile Number
                  </button>
                </div>
              )}
              {otpError && (
                <p className="font-body text-xs text-dark-error" role="alert">
                  {otpError}
                </p>
              )}
            </div>

            {/* Section 2: Vehicle Number & Specifications */}
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-4 md:p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">
                  directions_car
                </span>
                <h2 className="font-headline text-lg font-bold text-dark-on-surface">
                  2. Complete Vehicle &amp; Driver Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Vehicle number (Plate)</span>
                  <input
                    type="text"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                    placeholder="MH 12 TX 4589"
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface uppercase focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Car model</span>
                  <select
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  >
                    {STANDARD_MODELS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                    <option value="other">Other / New Vehicle Model</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Fuel variant</span>
                  <select
                    value={fuel}
                    onChange={(e) => setFuel(e.target.value as FuelType)}
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  >
                    <option value="Diesel">Diesel</option>
                    <option value="Petrol">Petrol</option>
                    <option value="CNG">CNG</option>
                  </select>
                </label>
              </div>

              {vehicleModel === 'other' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-sm font-semibold text-dark-on-surface">
                      New vehicle make &amp; model
                    </span>
                    <input
                      type="text"
                      value={customModel}
                      onChange={(e) => setCustomModel(e.target.value)}
                      placeholder="e.g. Toyota Fortuner Legender or Force Urbania"
                      className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-sm font-semibold text-dark-on-surface">Passenger capacity</span>
                    <input
                      type="number"
                      min={4}
                      max={50}
                      value={capacity}
                      onChange={(e) => setCapacity(Number(e.target.value) || 7)}
                      className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </label>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Model year</span>
                  <input
                    type="number"
                    min={2018}
                    max={2026}
                    value={modelYear}
                    onChange={(e) => setModelYear(Number(e.target.value) || 2024)}
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Chauffeur name</span>
                  <input
                    type="text"
                    value={chauffeurName}
                    onChange={(e) => setChauffeurName(e.target.value)}
                    placeholder="Driver full name"
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Driving license no.</span>
                  <input
                    type="text"
                    value={licenseNo}
                    onChange={(e) => setLicenseNo(e.target.value.toUpperCase())}
                    placeholder="DL number"
                    className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface uppercase focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Section 3: Required Document & Car Photo Uploads */}
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-4 md:p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">
                  upload_file
                </span>
                <h2 className="font-headline text-lg font-bold text-dark-on-surface">
                  3. Upload Registration Papers &amp; Car Photos
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="rounded-md bg-dark-surface-container border border-dashed border-dark-outline hover:border-electric-blue p-4 flex flex-col items-center text-center gap-1.5 cursor-pointer transition-colors">
                  <span className="material-symbols-outlined text-dark-primary text-2xl" aria-hidden="true">
                    description
                  </span>
                  <span className="font-headline text-sm font-semibold text-dark-on-surface">
                    Registration Papers (RC)
                  </span>
                  <span className="font-body text-xs text-dark-on-surface-variant break-all">
                    {rcFileName ? `Uploaded: ${rcFileName}` : 'Upload RC PDF or JPG/PNG'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setRcFileName(file.name);
                    }}
                  />
                </label>

                <label className="rounded-md bg-dark-surface-container border border-dashed border-dark-outline hover:border-electric-blue p-4 flex flex-col items-center text-center gap-1.5 cursor-pointer transition-colors">
                  <span className="material-symbols-outlined text-dark-primary text-2xl" aria-hidden="true">
                    add_a_photo
                  </span>
                  <span className="font-headline text-sm font-semibold text-dark-on-surface">Upload Car Pictures</span>
                  <span className="font-body text-xs text-dark-on-surface-variant">
                    {carPicCount > 0 ? `${carPicCount} photo(s) selected` : 'Front, side & cabin photos'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      const files = e.target.files;
                      if (files && files.length > 0) {
                        setCarPicCount(files.length);
                        setPreviewImg(URL.createObjectURL(files[0]));
                      }
                    }}
                  />
                </label>

                <label className="rounded-md bg-dark-surface-container border border-dashed border-dark-outline hover:border-electric-blue p-4 flex flex-col items-center text-center gap-1.5 cursor-pointer transition-colors">
                  <span className="material-symbols-outlined text-dark-primary text-2xl" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-headline text-sm font-semibold text-dark-on-surface">
                    Insurance &amp; Permit
                  </span>
                  <span className="font-body text-xs text-dark-on-surface-variant break-all">
                    {insFileName ? `Uploaded: ${insFileName}` : 'Valid policy & tourist permit'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setInsFileName(file.name);
                    }}
                  />
                </label>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmitOnboarding}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">task_alt</span>
              <span>Submit Car &amp; Documents for Y5&apos;S Verification</span>
            </button>

            {submitted && (
              <div
                className="rounded-md bg-success/20 border border-success p-4 flex flex-wrap items-center justify-between gap-4"
                role="status"
              >
                <div>
                  <p className="font-headline text-base font-bold text-success">
                    Application Submitted · Sent to Admin Verification Queue
                  </p>
                  <p className="font-body text-sm text-dark-on-surface">
                    Your vehicle details, RC papers, and photos are logged. Use the top ON/OFF switch in the Owner Console to grab trips.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('owner-portal')}
                    className="px-4 py-2 rounded bg-success text-on-success font-label text-xs font-semibold cursor-pointer"
                  >
                    Open Owner Console →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('admin-console')}
                    className="px-4 py-2 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-xs font-semibold cursor-pointer"
                  >
                    Review in Admin →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Existing Car Owner Sign In */}
        {modeTab === 'signin' && (
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-dark-on-surface">
                Registered Owner Mobile or Email
              </span>
              <input
                type="text"
                value={signinIdentity}
                onChange={(e) => setSigninIdentity(e.target.value)}
                placeholder="+91 98201 77430"
                className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-dark-on-surface">Password</span>
              <div className="relative flex items-center">
                <input
                  type="password"
                  value={signinPw}
                  onChange={(e) => setSigninPw(e.target.value)}
                  placeholder="Enter owner password"
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </div>
            </label>
            <button
              type="button"
              onClick={() => navigate('owner-portal')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary cursor-pointer"
            >
              <span>Sign In &amp; Go to ON/OFF Trip Console</span>
            </button>
          </div>
        )}
      </section>

      {/* Right: Live Car Photo Preview & Verification Checklist */}
      <aside className="lg:col-span-4 flex flex-col gap-6">
        <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden">
          <div className="h-44 bg-dark-surface-container-lowest overflow-hidden">
            <VehicleImage src={previewImg} alt="Uploaded car preview" fallbackTitle={displayModel} />
          </div>
          <div className="p-6 flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
              Vehicle Card Preview
            </span>
            <h2 className="font-headline text-lg font-bold text-dark-on-surface">
              {displayModel} · {fuel}
            </h2>
            <p className="font-mono text-sm text-dark-on-surface-variant">
              Plate: {plateNumber || 'MH 12 TX 4589'}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-3">
          <h3 className="font-headline text-base font-semibold text-dark-on-surface">Verification Checklist</h3>
          <ul className="flex flex-col gap-2 font-body text-sm text-dark-on-surface-variant">
            {[
              { done: phoneVerified, text: 'Phone number verified via SMS OTP' },
              { done: Boolean(rcFileName), text: 'Registration papers (RC) uploaded' },
              { done: carPicCount > 0, text: 'Car exterior & interior photo uploaded' },
              { done: Boolean(insFileName), text: 'Commercial insurance & permit uploaded' },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-2">
                <span
                  className={`material-symbols-outlined text-base ${
                    item.done ? 'text-success' : 'text-dark-outline'
                  }`}
                  aria-hidden="true"
                >
                  {item.done ? 'check_circle' : 'radio_button_unchecked'}
                </span>
                <span className={item.done ? 'text-dark-on-surface' : 'text-dark-on-surface-variant'}>
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </main>
  );
};
