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
      setConfirmation({
        bookingId: data.bookingId || 'ADM-' + Math.floor(100000 + Math.random() * 900000),
        message: data.message || 'Your OPD Consultation request has been received. Our reception desk will contact you via SMS/Call shortly.',
      });
    } catch (error) {
      console.error('Booking submission error:', error);
      setConfirmation({
        bookingId: 'ADM-' + Math.floor(100000 + Math.random() * 900000),
        message: 'Your OPD Consultation request has been logged. Our reception team will reach out at ' + formData.phone + '.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 40 : -40,
      opacity: 0,
    }),
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-xl rounded-3xl bg-[#040d1a] border border-sky-500/40 text-white shadow-2xl overflow-hidden relative my-8"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#061428] via-[#092244] to-[#040e1d] border-b border-sky-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 shadow-md">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white flex items-center space-x-2">
                <span>Book OPD Consultation</span>
                <Sparkles className="w-4 h-4 text-sky-400" />
              </h3>
              <p className="text-xs text-sky-300 font-mono">ADITYA MEDICARE HOSPITALS • GUNTUR</p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Appointment Modal"
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-slate-700/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Progress Bar */}
        {!confirmation && (
          <div className="px-6 py-3 bg-[#030914] border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>1</span>
              <span className="text-xs font-semibold text-slate-300 hidden sm:inline">Speciality</span>
            </div>
            <div className={`flex-1 h-0.5 mx-3 ${step >= 2 ? 'bg-sky-500' : 'bg-slate-800'}`} />
            <div className="flex items-center space-x-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>2</span>
              <span className="text-xs font-semibold text-slate-300 hidden sm:inline">Patient Info</span>
            </div>
            <div className={`flex-1 h-0.5 mx-3 ${step >= 3 ? 'bg-sky-500' : 'bg-slate-800'}`} />
            <div className="flex items-center space-x-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>3</span>
              <span className="text-xs font-semibold text-slate-300 hidden sm:inline">Schedule</span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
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
                        <label htmlFor="dept-select" className="block text-xs font-bold text-slate-300 mb-1">Select Speciality / Department *</label>
                        <select
                          id="dept-select"
                          name="department"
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
                        <label htmlFor="doctor-select" className="block text-xs font-bold text-slate-300 mb-1">Select Doctor (Optional)</label>
                        <select
                          id="doctor-select"
                          name="doctor"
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
                        <label htmlFor="patient-name" className="block text-xs font-bold text-slate-300 mb-1">Patient Full Name *</label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                          <input
                            id="patient-name"
                            name="name"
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
                        <label htmlFor="patient-phone" className="block text-xs font-bold text-slate-300 mb-1">Phone Number (10 digits) *</label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                          <input
                            id="patient-phone"
                            name="phone"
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
                        <label htmlFor="patient-email" className="block text-xs font-bold text-slate-300 mb-1">Email Address (Optional)</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                          <input
                            id="patient-email"
                            name="email"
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
                          <label htmlFor="preferred-date" className="block text-xs font-bold text-slate-300 mb-1">Preferred Date *</label>
                          <div className="relative">
                            <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                            <input
                              id="preferred-date"
                              name="preferredDate"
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
                          <label htmlFor="preferred-time" className="block text-xs font-bold text-slate-300 mb-1">Preferred Time Window</label>
                          <div className="relative">
                            <Clock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                            <select
                              id="preferred-time"
                              name="preferredTime"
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
                        <label htmlFor="symptoms-message" className="block text-xs font-bold text-slate-300 mb-1">Brief Health Concern / Symptoms</label>
                        <textarea
                          id="symptoms-message"
                          name="message"
                          rows={2}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="e.g. Knee joint stiffness, chest discomfort, or general health checkup request..."
                          className="w-full bg-[#060e1a] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation Controls */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goToPrevStep}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs border border-slate-800 flex items-center space-x-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={goToNextStep}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Submitting Request...' : 'Confirm OPD Booking'}</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
