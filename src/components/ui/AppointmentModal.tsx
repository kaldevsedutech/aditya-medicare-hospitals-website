import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, Mail, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, Stethoscope, Sparkles } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../../data/hospitalData';
import { AppointmentFormData } from '../../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedDeptId?: string;
  preSelectedDoctorId?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  preSelectedDeptId,
  preSelectedDoctorId,
}) => {
  const [step, setStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1); // 1 = forward, -1 = backward

  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    phone: '',
    email: '',
    department: preSelectedDeptId || 'orthopedics',
    doctor: preSelectedDoctorId || '',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredTime: '10:00 AM - 12:00 PM',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmation, setConfirmation] = useState<{ bookingId: string; message: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredDoctors = DOCTORS.filter(
    (d) => !formData.department || d.departmentId === formData.department
  );

  const selectedDepartmentObj = DEPARTMENTS.find((d) => d.id === formData.department);

  const goToNextStep = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!formData.department) {
        setErrorMsg('Please select a clinical department/speciality.');
        return;
      }
    } else if (step === 2) {
      if (!formData.name.trim()) {
        setErrorMsg('Please enter the patient full name.');
        return;
      }
      if (!formData.phone.trim() || formData.phone.length < 10) {
        setErrorMsg('Please enter a valid 10-digit phone number.');
        return;
      }
    }
    setDirection(1);
    setStep((prev) => Math.min(prev + 1, 3));
  };

  const goToPrevStep = () => {
    setErrorMsg('');
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.department) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setConfirmation({
          bookingId: data.bookingId,
          message: data.message,
        });
      } else {
        setErrorMsg(data.error || 'Failed to register appointment. Please call 0863-294-4445.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network issue. Please call 0863-294-4445 for instant booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-2xl rounded-3xl bg-[#09182d] border border-sky-500/30 text-white shadow-2xl overflow-hidden p-6 md:p-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div>
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>NABH ACCREDITED OPD DESK</span>
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">Book Medical Consultation</h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Step Visual Progress Bar */}
        {!confirmation && (
          <div className="mb-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span className={step >= 1 ? 'text-sky-400 font-bold' : ''}>1. Speciality & Doctor</span>
              <span className={step >= 2 ? 'text-sky-400 font-bold' : ''}>2. Patient Details</span>
              <span className={step >= 3 ? 'text-sky-400 font-bold' : ''}>3. Schedule & Symptoms</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 h-full"
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {confirmation ? (
          /* Confirmation Success Box */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h4 className="text-2xl font-bold text-white">Appointment Request Confirmed!</h4>
            <div className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono text-xs font-bold">
              REFERENCE ID: {confirmation.bookingId}
            </div>

            <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">{confirmation.message}</p>

            <div className="pt-4 border-t border-slate-800 flex justify-center space-x-3">
              <button
                onClick={() => {
                  setConfirmation(null);
                  setStep(1);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 cursor-pointer"
              >
                Close & Finish
              </button>
            </div>
          </motion.div>
        ) : (
          /* Multi-Step Animated Form */
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="min-h-[260px] relative overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                {step === 1 && (
                  <motion.div
                    key="step1"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs flex items-center space-x-2">
                      <Stethoscope className="w-4 h-4 shrink-0 text-sky-400" />
                      <span>Select your required clinical department and preferred specialist consultant.</span>
                    </div>

                    {/* Department Select */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Select Speciality / Department *</label>
                      <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value, doctor: '' })}
                        className="w-full bg-[#060e1a] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept.id} value={dept.id}>
                            {dept.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Department Info Preview */}
                    {selectedDepartmentObj && (
                      <div className="p-3 rounded-xl bg-[#060e1a]/80 border border-slate-800 text-xs space-y-1">
                        <span className="text-sky-400 font-bold text-[11px] uppercase tracking-wider">{selectedDepartmentObj.name}</span>
                        <p className="text-slate-300 text-[11px] leading-relaxed">{selectedDepartmentObj.shortDescription}</p>
                      </div>
                    )}

                    {/* Doctor Select */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Select Doctor (Optional)</label>
                      <select
                        value={formData.doctor}
                        onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                        className="w-full bg-[#060e1a] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                      >
                        <option value="">Any Available Senior Chief Specialist</option>
                        {filteredDoctors.map((doc) => (
                          <option key={doc.id} value={doc.name}>
                            {doc.name} ({doc.experience} Exp)
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs flex items-center space-x-2">
                      <User className="w-4 h-4 shrink-0 text-sky-400" />
                      <span>Provide patient contact details for SMS confirmation & OPD queue token allocation.</span>
                    </div>

                    {/* Patient Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Patient Full Name *</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Ramesh Kumar"
                          className="w-full bg-[#060e1a] border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number (10 digits) *</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 9876543210"
                          className="w-full bg-[#060e1a] border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Email Address (Optional)</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. ramesh@example.com"
                          className="w-full bg-[#060e1a] border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs flex items-center space-x-2">
                      <Calendar className="w-4 h-4 shrink-0 text-sky-400" />
                      <span>Select your preferred OPD schedule slot and describe any symptoms.</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Preferred Date */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">Preferred Date *</label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                          <input
                            type="date"
                            required
                            value={formData.preferredDate}
                            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                            className="w-full bg-[#060e1a] border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                          />
                        </div>
                      </div>

                      {/* Preferred Time */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">Preferred Time Window</label>
                        <div className="relative">
                          <Clock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                          <select
                            value={formData.preferredTime}
                            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                            className="w-full bg-[#060e1a] border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                          >
                            <option value="09:00 AM - 11:00 AM">Morning: 09:00 AM - 11:00 AM</option>
                            <option value="11:00 AM - 01:00 PM">Late Morning: 11:00 AM - 01:00 PM</option>
                            <option value="02:00 PM - 05:00 PM">Afternoon: 02:00 PM - 05:00 PM</option>
                            <option value="05:00 PM - 08:00 PM">Evening: 05:00 PM - 08:00 PM</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Health Symptoms / Remarks */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Brief Health Concern / Symptoms</label>
                      <textarea
                        rows={2}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe key symptoms, joint pain, or prior medical reports..."
                        className="w-full bg-[#060e1a] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation Buttons Bar */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={goToPrevStep}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-[11px] text-slate-400">
                  Emergency: <strong className="text-red-400">0863-294-4444</strong>
                </span>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={goToNextStep}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/25 transition-all cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
                >
                  <span>{isSubmitting ? 'Confirming...' : 'Confirm Request'}</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};

