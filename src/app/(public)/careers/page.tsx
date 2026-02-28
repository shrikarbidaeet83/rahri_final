'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { getJobs } from '@/services/job.service';
import { FormInput } from '@/components/common/FormField';
import SubmissionToast from '@/components/common/SubmissionToast';
import { onStaticDataReady } from '@/services/static-data.service';
import type { Job } from '@/types/job';

const GALLERY_IMAGES = [
  '/images/gallery-1.jpg',
  '/images/gallery-2.jpg',
  '/images/gallery-3.jpg',
];

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

interface ApplyForm {
  name: string;
  phone: string;
  email: string;
  qualification: string;
  resume: File | null;
}

const EMPTY_FORM: ApplyForm = {
  name: '',
  phone: '',
  email: '',
  qualification: '',
  resume: null,
};

function formatFileSize (bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function CareersPage () {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [form, setForm] = useState<ApplyForm>(EMPTY_FORM);
  const [resumeError, setResumeError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loadData = () => {
      const loaded = getJobs();
      setJobs(loaded);
      if (loaded.length > 0) setOpenId(loaded[0].id);
    };

    (async () => {
      await Promise.resolve();
      loadData();
    })();
    const unsubscribe = onStaticDataReady(loadData);

    return () => {
      unsubscribe();
    };
  }, []);

  function toggleJob (id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  function openApply (job: Job) {
    setApplyJob(job);
    setForm(EMPTY_FORM);
    setResumeError('');
    setSubmitted(false);
  }

  function closeApply () {
    setApplyJob(null);
  }

  function handleChange (e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFile (e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (file && file.size > MAX_RESUME_BYTES) {
      setResumeError('Please upload a smaller resume (5 MB or Less)');
      setForm((prev) => ({ ...prev, resume: null }));
      if (fileRef.current) fileRef.current.value = '';
      return;
    }
    setResumeError('');
    setForm((prev) => ({ ...prev, resume: file }));
  }

  function removeResume () {
    setForm((prev) => ({ ...prev, resume: null }));
    setResumeError('');
    if (fileRef.current) fileRef.current.value = '';
  }

  function handleSubmit (e: React.FormEvent) {
    e.preventDefault();
    try {
      const raw = localStorage.getItem('jobApplications') || '[]';
      const applications = JSON.parse(raw);
      applications.push({
        id: Date.now(),
        jobTitle: applyJob?.title ?? '',
        name: form.name,
        phone: form.phone,
        email: form.email,
        qualification: form.qualification,
        resumeName: form.resume?.name ?? '',
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('jobApplications', JSON.stringify(applications));
    } catch {
      // silently fail
    }
    setSubmitted(true);
  }

  function handleSubmissionToastClose () {
    setSubmitted(false);
    setForm(EMPTY_FORM);
    setResumeError('');
  }

  function splitLines (text: string) {
    return text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
  }

  return (
    <>
      {/* Job Listings */}
      <section className="pt-28 pb-16 lg:pb-20 bg-white">
        <div className="site-container">
          <div className="max-w-3xl mx-auto">
            <h1
              className="type-h2 text-gray-900 mb-1"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Openings in your organisation
            </h1>
            <p className="text-sm text-gray-500 mb-8">Description</p>

            {jobs.length === 0 ? (
              <p className="text-gray-500 py-12 text-center">No open positions right now. Check back soon!</p>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => {
                  const isOpen = openId === job.id;
                  const responsibilities = splitLines(job.responsibilities);
                  const requirements = splitLines(job.requirements);

                  return (
                    <div
                      key={job.id}
                      className={`rounded-xl border-[1.5px] bg-white transition-all ${
                        isOpen
                          ? 'border-(--color-primary) shadow-sm'
                          : 'border-(--line-soft) hover:border-(--color-primary) hover:shadow-sm'
                      }`}
                    >
                      {/* Card header — always visible */}
                      <button
                        type="button"
                        onClick={() => toggleJob(job.id)}
                        className="w-full flex items-center gap-4 px-5 py-4 text-left"
                      >
                        {/* Briefcase icon */}
                        <span className="shrink-0 w-9 h-9 rounded-lg bg-(--color-secondary-soft) flex items-center justify-center text-(--color-secondary)">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.073a2.25 2.25 0 01-2.25 2.25h-12a2.25 2.25 0 01-2.25-2.25V14.15M15.75 9.75V6.75A2.25 2.25 0 0013.5 4.5h-3a2.25 2.25 0 00-2.25 2.25v3M3.375 9.75h17.25c.621 0 1.125-.504 1.125-1.125V8.25c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v.375c0 .621.504 1.125 1.125 1.125z" />
                          </svg>
                        </span>

                        <div className="flex-1 min-w-0">
                          <p className="text-base font-semibold text-gray-900">{job.title}</p>
                          <p className="text-sm text-gray-500 mt-0.5">
                            Years of experience: {job.experience || 'N/A'} | Location: {job.location}
                          </p>
                        </div>

                        <svg
                          className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {/* Expanded content */}
                      {isOpen && (
                        <div className="px-5 pb-5 border-t border-gray-100">
                          <div className="pt-4 space-y-4">
                            {job.description && (
                              <div>
                                <p className="text-sm font-semibold text-gray-900 mb-1">Job Details</p>
                                <p className="text-sm text-gray-500 leading-relaxed">{job.description}</p>
                              </div>
                            )}

                            {responsibilities.length > 0 && (
                              <div>
                                <p className="text-sm font-semibold text-gray-900 mb-1">Responsibilities:</p>
                                <ul className="space-y-1">
                                  {responsibilities.map((r, i) => (
                                    <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
                                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                                      {r}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {requirements.length > 0 && (
                              <div>
                                <p className="text-sm font-semibold text-gray-900 mb-1">Requirements:</p>
                                <ul className="space-y-1">
                                  {requirements.map((r, i) => (
                                    <li key={i} className="text-sm text-gray-500 flex items-start gap-2">
                                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                                      {r}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() => openApply(job)}
                              className="w-full py-2.5 rounded-xl border border-(--color-primary) text-(--color-primary) text-sm font-semibold hover:bg-(--color-primary-soft) transition-colors"
                            >
                              Apply
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why you should join us */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="type-h2 text-gray-900 mb-6"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Why you should join us?
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Rahri Services Pvt. Ltd. is one of the fastest-growing real estate marketing firms,
                offering phenomenal opportunities for career growth. We strongly believe in
                maintaining a healthy balance between professional success and personal life. At
                Rahri Services, we create an environment that supports ambition, rewards
                performance, and encourages continuous growth. Rahri is the right place for
                individuals who have big dreams and aspire to achieve a larger and more successful
                life.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-video relative">
              <Image
                src="/images/why-join-us.jpg"
                alt="Life at Rahri Services"
                fill
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="site-container">
          <h2
            className="type-h2 text-gray-900 mb-10 text-center"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Gallery
          </h2>
          {/* 1 large image left (spans 2 rows) + 2 stacked right */}
          <div className="grid grid-cols-2 gap-4 max-w-4xl mx-auto">
            <div className="row-span-2 rounded-2xl overflow-hidden bg-gray-200 relative">
              <Image
                src={GALLERY_IMAGES[0]}
                alt="Gallery 1"
                fill
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-gray-200 aspect-video relative">
              <Image
                src={GALLERY_IMAGES[1]}
                alt="Gallery 2"
                fill
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-gray-200 aspect-video relative">
              <Image
                src={GALLERY_IMAGES[2]}
                alt="Gallery 3"
                fill
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      {applyJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={closeApply}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={closeApply}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3
              className="type-h4 text-gray-900 mb-1"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Apply for the job
            </h3>
            <p className="text-sm text-gray-500 mb-5">{applyJob.title}</p>

            {submitted ? (
              <div className="py-4">
                <SubmissionToast onClose={handleSubmissionToastClose} />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <FormInput
                  name="name"
                  label="Enter your full name"
                  required
                  value={form.name}
                  onChange={handleChange}
                />
                <FormInput
                  name="phone"
                  label="Enter your number"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                />
                <FormInput
                  name="email"
                  label="Enter your email id"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                />
                <FormInput
                  name="qualification"
                  label="Enter your qualification"
                  required
                  value={form.qualification}
                  onChange={handleChange}
                />

                {/* File upload */}
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">Upload Resume*</p>

                  {form.resume ? (
                    /* Valid file — card view */
                    <div className="flex items-center gap-3 p-4 rounded-xl border border-(--color-primary) bg-white">
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-(--color-primary-soft) flex items-center justify-center text-(--color-primary)">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{form.resume.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{formatFileSize(form.resume.size)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={removeResume}
                        aria-label="Remove resume"
                        className="shrink-0 text-gray-400 hover:text-gray-700 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    /* Empty / error state */
                    <>
                      <div className="border-2 border-dashed border-gray-200 rounded-xl p-5 text-center hover:border-(--color-primary) transition-colors cursor-pointer"
                        onClick={() => fileRef.current?.click()}
                      >
                        <svg
                          className="w-8 h-8 text-gray-300 mx-auto mb-2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                        </svg>
                        <p className="text-xs text-gray-500">Choose a file or drag &amp; drop it here</p>
                        <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX - 5 MB</p>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
                          className="pub-btn pub-btn-secondary mt-3 mx-auto"
                        >
                          Browse file
                        </button>
                      </div>
                      {resumeError && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-(--color-error)">
                          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                          </svg>
                          {resumeError}
                        </p>
                      )}
                    </>
                  )}

                  <input
                    ref={fileRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFile}
                  />
                </div>

                <button
                  type="submit"
                  disabled={!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.qualification.trim() || !form.resume}
                  className="pub-btn pub-btn-primary w-full justify-center mt-2"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
