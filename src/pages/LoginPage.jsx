import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100';

export default function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState('details');
  const [form, setForm] = useState({ mobile: '', email: '' });
  const [code, setCode] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <p className="mb-6 text-center text-xl font-extrabold tracking-tight text-ink">
          Cricket <span className="text-gold-600">Platform</span>
        </p>

        <Card className="p-8">
          {step === 'details' ? (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setStep('code');
              }}
            >
              <div>
                <h1 className="text-2xl font-extrabold text-ink">Welcome back</h1>
                <p className="mt-1 text-sm text-muted">Log in with your mobile number and email.</p>
              </div>

              <div>
                <label htmlFor="mobile" className="mb-1.5 block text-sm font-semibold text-ink">Mobile number</label>
                <div className="flex gap-2">
                  <span className="flex items-center rounded-xl border border-line bg-canvas px-3 text-sm font-semibold text-muted">+91</span>
                  <input id="mobile" name="mobile" type="tel" inputMode="numeric" required value={form.mobile} onChange={handleChange} placeholder="98765 43210" className={inputClass} />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">Email address</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                <p className="mt-1.5 text-xs text-muted">We'll send a 6-digit code to this email.</p>
              </div>

              <Button type="submit" className="w-full">Send code</Button>

              <p className="text-center text-sm text-muted">
                New here? <Link to="/login" className="font-semibold text-brand-700">Create an account</Link>
              </p>
            </form>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                navigate('/dashboard');
              }}
            >
              <div>
                <h1 className="text-2xl font-extrabold text-ink">Enter the code</h1>
                <p className="mt-1 text-sm text-muted">We sent a 6-digit code to {form.email}.</p>
              </div>

              <div>
                <label htmlFor="code" className="mb-1.5 block text-sm font-semibold text-ink">6-digit code</label>
                <input
                  id="code"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  className={`${inputClass} text-center text-2xl font-extrabold tracking-[0.5em]`}
                />
                <p className="mt-2 text-xs text-muted">Demo only: no code is sent yet, so any six digits will work.</p>
              </div>

              <Button type="submit" className="w-full" disabled={code.length !== 6}>Verify and continue</Button>

              <button type="button" onClick={() => setStep('details')} className="w-full text-center text-sm font-semibold text-brand-700">
                Change email or mobile
              </button>
            </form>
          )}
        </Card>

        <p className="mt-6 text-center text-sm">
          <Link to="/" className="font-semibold text-muted hover:text-ink">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}