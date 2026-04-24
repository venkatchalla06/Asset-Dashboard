import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';

const NATURE_OPTIONS = [
  'Interruption/Failure of Power Supply',
  'Meter Related Complaints',
  'Billing Complaints',
  'MP Cases',
  'Short Billing/Back Billing',
  'Voltage Problems',
  'Release of New Services',
  'Title Transfer',
  'Category Change',
  'DTR Complaint',
  'Disconnection/Reconnection',
  'Additional Loads',
  'Others',
];

export default function CGRFComplaintForm() {
  const [form, setForm] = useState({
    consumerName: '', scno: '', mobile: '', email: '',
    circleId: '', districtId: '', address: '',
    natureOfGrievance: '', description: '', language: 'EN',
  });
  const [files, setFiles] = useState({ caseDoc: null, complaintDoc: null, addressProof: null });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  function handleInput(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleFile(e) {
    const { name, files: fileList } = e.target;
    setFiles(f => ({ ...f, [name]: fileList[0] || null }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.consumerName || !form.scno || !form.mobile || !form.natureOfGrievance || !form.description) {
      setError('Please fill all mandatory fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('compObj', JSON.stringify(form));
      if (files.caseDoc) formData.append('filename', files.caseDoc);
      if (files.complaintDoc) formData.append('filenameCmpnt', files.complaintDoc);
      if (files.addressProof) formData.append('optCompAddrdsFile', files.addressProof);

      const res = await axiosInstance.post('/cgrf/complaint', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setSuccess(res.data);
      } else {
        setError(res.data.message || 'Submission failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div className="card" style={{ maxWidth: '560px', margin: '0 auto', overflow: 'hidden' }}>
          <div style={{ background: 'var(--color-success)', padding: '32px', color: 'var(--color-white)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✓</div>
            <h2 style={{ fontWeight: 300, fontSize: '1.5rem' }}>Complaint Submitted</h2>
          </div>
          <div className="card-body" style={{ padding: '32px' }}>
            <p style={{ fontSize: '0.875rem', color: '#525252', marginBottom: '20px' }}>
              Your CGRF complaint has been registered successfully.
            </p>
            {success.complaintId && (
              <div style={{ background: 'var(--color-gray-50)', padding: '16px', marginBottom: '20px' }}>
                <p className="text-label">Complaint ID</p>
                <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-primary)', fontFamily: "'IBM Plex Mono', monospace" }}>
                  {success.complaintId}
                </p>
              </div>
            )}
            <p style={{ fontSize: '0.8125rem', color: '#6f6f6f', marginBottom: '24px' }}>
              Save this Complaint ID for future reference. You will receive SMS/email updates on resolution progress.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/cgrf/status" className="btn btn-primary">Track Status →</Link>
              <Link to="/cgrf" className="btn btn-secondary">Back to CGRF</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <p className="text-label" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>CGRF</p>
          <h1>File CGRF Complaint</h1>
          <p>Submit your grievance with supporting documents. Complaints are processed within 45 days.</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: '800px' }}>
          {/* Language toggle */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
            {[{ value: 'EN', label: 'English' }, { value: 'TE', label: 'తెలుగు' }].map(lang => (
              <button key={lang.value} onClick={() => setForm(f => ({ ...f, language: lang.value }))}
                style={{
                  padding: '8px 20px', fontSize: '0.875rem', border: '1px solid',
                  cursor: 'pointer', background: form.language === lang.value ? 'var(--color-primary)' : 'var(--color-white)',
                  color: form.language === lang.value ? 'var(--color-white)' : 'var(--color-primary)',
                  borderColor: 'var(--color-primary)',
                }}>
                {lang.label}
              </button>
            ))}
          </div>

          {error && (
            <div className="alert alert-error" style={{ marginBottom: '24px' }}>
              <span>⚠</span><span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Section: Consumer Details */}
            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ background: 'var(--color-primary)', color: 'var(--color-white)', width: '24px', height: '24px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>1</span>
                Consumer Information
              </h3>
              <p style={{ fontSize: '0.8125rem', color: '#6f6f6f', marginBottom: '24px', paddingLeft: '34px' }}>Fields marked with * are mandatory</p>

              <div className="grid-2" style={{ gap: '24px 32px' }}>
                <div className="field-group">
                  <label className="field-label">Consumer Name *</label>
                  <input className="field-input" name="consumerName" value={form.consumerName} onChange={handleInput} placeholder="Full name as per connection" required />
                </div>
                <div className="field-group">
                  <label className="field-label">Service Connection No. (SCNO) *</label>
                  <input className="field-input" name="scno" value={form.scno} onChange={handleInput} placeholder="e.g. VJA1234567890" required style={{ fontFamily: "'IBM Plex Mono', monospace" }} />
                </div>
                <div className="field-group">
                  <label className="field-label">Mobile Number *</label>
                  <input className="field-input" name="mobile" value={form.mobile} onChange={handleInput} placeholder="10-digit mobile" maxLength={10} required />
                </div>
                <div className="field-group">
                  <label className="field-label">Email Address</label>
                  <input className="field-input" name="email" value={form.email} onChange={handleInput} placeholder="email@example.com" type="email" />
                </div>
              </div>

              <div className="field-group" style={{ marginTop: '24px' }}>
                <label className="field-label">Address</label>
                <textarea name="address" value={form.address} onChange={handleInput}
                  placeholder="Full postal address"
                  style={{ width: '100%', minHeight: '80px', border: 'none', borderBottom: '2px solid var(--color-gray-400)', padding: '10px 0', fontFamily: 'inherit', fontSize: '1rem', resize: 'vertical', outline: 'none' }}
                />
              </div>
            </div>

            {/* Section: Grievance Details */}
            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ background: 'var(--color-primary)', color: 'var(--color-white)', width: '24px', height: '24px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>2</span>
                Grievance Details
              </h3>
              <p style={{ fontSize: '0.8125rem', color: '#6f6f6f', marginBottom: '24px', paddingLeft: '34px' }}>Describe your issue clearly for faster resolution</p>

              <div className="field-group">
                <label className="field-label">Nature of Grievance *</label>
                <select name="natureOfGrievance" value={form.natureOfGrievance} onChange={handleInput}
                  style={{ width: '100%', border: 'none', borderBottom: '2px solid var(--color-gray-400)', padding: '10px 0', fontSize: '1rem', background: 'transparent', color: form.natureOfGrievance ? 'var(--color-gray-900)' : 'var(--color-gray-400)', outline: 'none' }}
                  required>
                  <option value="">Select nature of grievance</option>
                  {NATURE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>

              <div className="field-group" style={{ marginTop: '24px' }}>
                <label className="field-label">Description of Complaint *</label>
                <textarea name="description" value={form.description} onChange={handleInput}
                  placeholder="Provide detailed description of your grievance..."
                  style={{ width: '100%', minHeight: '120px', border: 'none', borderBottom: '2px solid var(--color-gray-400)', padding: '10px 0', fontFamily: 'inherit', fontSize: '1rem', resize: 'vertical', outline: 'none' }}
                  required />
              </div>
            </div>

            {/* Section: Documents */}
            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ background: 'var(--color-primary)', color: 'var(--color-white)', width: '24px', height: '24px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>3</span>
                Supporting Documents
              </h3>
              <p style={{ fontSize: '0.8125rem', color: '#6f6f6f', marginBottom: '24px', paddingLeft: '34px' }}>Upload relevant documents (PDF, JPG, PNG — max 5MB each)</p>

              <div className="grid-3" style={{ gap: '24px' }}>
                {[
                  { name: 'caseDoc', label: 'Case Document *', hint: 'Bill copy, meter photo, etc.' },
                   { name: 'complaintDoc', label: 'Complaint Letter', hint: 'Written complaint if any' },
                  { name: 'addressProof', label: 'Address Proof', hint: 'Optional address verification' },
                ].map(doc => (
                  <div key={doc.name} style={{ background: 'var(--color-gray-50)', padding: '20px', border: '2px dashed var(--color-gray-200)', textAlign: 'center', cursor: 'pointer', position: 'relative' }}>
                    <input type="file" name={doc.name} onChange={handleFile}
                      accept=".pdf,.jpg,.jpeg,.png"
                      style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>📎</div>
                    <p style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--color-gray-900)' }}>{doc.label}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)', marginTop: '4px' }}>{doc.hint}</p>
                    {files[doc.name] && (
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '8px', fontWeight: 500 }}>
                        ✓ {files[doc.name].name}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <button type="submit" disabled={loading} className="btn btn-primary btn-lg">
                {loading ? '⟳ Submitting...' : 'Submit Complaint →'}
              </button>
              <Link to="/cgrf" className="btn btn-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
