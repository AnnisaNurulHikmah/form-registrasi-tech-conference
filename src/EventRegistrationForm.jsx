import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./EventRegistrationForm.css";

export default function EventRegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched" });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  function validatePassword(value) {
    const minLengthOK = typeof value === "string" && value.length >= 8;
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>[\]\\;/`~'_-]/.test(value);
    if (minLengthOK && hasNumber && hasSymbol) return true;
    return "Password harus 8+ karakter, mengandung angka & simbol";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const urlRegex = /^https?:\/\/[^\s$.?#].[^\s]*$/;

  const onSubmit = (data) => {
    console.log(data);
    setSubmittedName(data.fullName || "");
    setIsSubmitted(true);
  };

  useEffect(() => {
    if (!isSubmitted) return;
    const t = setTimeout(() => setIsSubmitted(false), 3000);
    return () => clearTimeout(t);
  }, [isSubmitted]);

  return (
    <div className="page-background">
      <div className="form-card">
        <h2>Form Registrasi Event</h2>

        {isSubmitted && (
          <div className="success-alert">
            Registrasi Berhasil, {submittedName || "Peserta"}!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="fullName">Nama Lengkap</label>
              <input
                id="fullName"
                type="text"
                placeholder="Masukkan nama lengkap"
                {...register("fullName", { required: "Nama lengkap wajib diisi" })}
              />
              {errors.fullName && <p className="error">{errors.fullName.message}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Masukkan username"
                {...register("username", {
                  required: "Username wajib diisi",
                  minLength: { value: 6, message: "Username minimal 6 karakter" },
                  maxLength: { value: 20, message: "Username maksimal 20 karakter" },
                })}
              />
              {errors.username && <p className="error">{errors.username.message}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Masukkan email"
                {...register("email", {
                  required: "Email wajib diisi",
                  pattern: { value: emailRegex, message: "Format email tidak valid" },
                })}
              />
              {errors.email && <p className="error">{errors.email.message}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Masukkan password"
                {...register("password", {
                  required: "Password wajib diisi",
                  validate: validatePassword,
                })}
              />
              {errors.password && <p className="error">{errors.password.message}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="age">Umur</label>
              <input
                id="age"
                type="number"
                placeholder="Masukkan umur"
                {...register("age", {
                  required: "Peserta harus berusia antara 18 dan 100 tahun",
                  min: { value: 18, message: "Peserta harus berusia antara 18 dan 100 tahun" },
                  max: { value: 100, message: "Peserta harus berusia antara 18 dan 100 tahun" },
                })}
              />
              {errors.age && <p className="error">{errors.age.message}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="ticketType">Tipe Tiket</label>
              <select
                id="ticketType"
                defaultValue=""
                {...register("ticketType", {
                  required: "Anda harus memilih tipe tiket",
                })}
              >
                <option value="">-- Pilih Tipe Tiket --</option>
                <option value="General Access">General Access</option>
                <option value="VIP">VIP</option>
                <option value="Student">Student</option>
              </select>
              {errors.ticketType && <p className="error">{errors.ticketType.message}</p>}
            </div>

            <div className="form-group full-width">
              <label htmlFor="websiteUrl">Situs Web Pribadi (Opsional)</label>
              <input
                id="websiteUrl"
                type="url"
                placeholder="https://contoh.com"
                {...register("websiteUrl", {
                  pattern: { value: urlRegex, message: "Format URL tidak valid" },
                })}
              />
              {errors.websiteUrl && <p className="error">{errors.websiteUrl.message}</p>}
            </div>

            <div className="form-group full-width checkbox">
              <label>
                <input
                  id="agreeToTerms"
                  type="checkbox"
                  {...register("agreeToTerms", {
                    required: "Anda harus menyetujui syarat dan ketentuan",
                  })}
                />
                Saya setuju dengan syarat & ketentuan
              </label>
              {errors.agreeToTerms && <p className="error">{errors.agreeToTerms.message}</p>}
            </div>
          </div>

          <button type="submit" disabled={isSubmitting}>
            Daftar
          </button>
        </form>
      </div>
    </div>
  );
}
