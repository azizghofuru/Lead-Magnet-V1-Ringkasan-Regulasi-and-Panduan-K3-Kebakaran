import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  Shield,
  AlertTriangle,
  FileText,
  CheckCircle,
  Phone,
  Mail,
  Download,
  Menu,
  X,
  FileWarning,
  Building2,
  Users,
  BadgeAlert,
  ArrowRight,
  Flame,
  CheckCircle2,
  AlertCircle,
  Scale,
  BellRing
} from 'lucide-react';
import { Link } from 'wouter';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

function ZohoOptinForm() {
  const srcDoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script type="text/javascript" src="https://ma.zoho.com/js/optin.min.js" onload="setupSF('sf3zef4338b38ec299cb2a8d90d3b01b1df8f79118bb8f77f52de20312abcda9b656','ZCFORMVIEW',false,'light')"></script>
  <script type="text/javascript">
    function runOnFormSubmit_sf3zef4338b38ec299cb2a8d90d3b01b1df8f79118bb8f77f52de20312abcda9b656(th){};
  </script>
  <style>
    body {
      margin: 0;
      padding: 10px;
      font-family: Arial, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      background: transparent;
    }
    #zcOptinOverLay {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 9998;
    }
    #zcOptinSuccessPopup {
      display: none;
      position: fixed;
      top: 50% !important;
      left: 50% !important;
      transform: translate(-50%, -50%);
      width: 90% !important;
      max-width: 500px !important;
      height: auto !important;
      background-color: #FFFFFF;
      border: 1px solid #E6E6E6;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
      padding: 25px !important;
      border-radius: 8px;
      z-index: 9999;
      box-sizing: border-box;
    }
    #customForm {
      width: 100%;
    }
    #customForm > div {
      margin: 0 auto;
    }
  </style>
</head>
<body>
  <div name="signupFormContainer">
    <input type="hidden" id="signupTmplName" value="quick_form_19">
    <input type="hidden" value="0" id="recapThemeOptin">
    <input type="hidden" id="orgNameFull" value="Rekapura">
    
    <div id="sf3zef4338b38ec299cb2a8d90d3b01b1df8f79118bb8f77f52de20312abcda9b656" data-type="signupform">
      <div id="customForm">
        <div class="quick_form_19_css" style="background-color: #ffffff; width: 100%; max-width: 320px; z-index: 2; font-family: Arial, sans-serif; border: 1px solid #cecece; border-radius: 8px; overflow: hidden; padding: 10px; box-sizing: border-box;" name="SIGNUP_BODY">
          <div style="text-align: center">
            <div style="font-size: 20px; font-weight: bold; color: #40494e; text-align: center; padding: 15px 0 5px; width: 100%; display: block" id="SIGNUP_HEADING">Join Our Newsletter</div>
            
            <form method="POST" id="zcampaignOptinForm" style="margin: 0px; width: 100%" action="https://gbchf-zgpm.maillist-manage.com/weboptin.zc" target="_zcSignup">
              <div style="background-color: rgb(255, 235, 232); padding: 10px; color: rgb(210, 0, 0); font-size: 11px; margin: 10px 0; border: 1px solid rgb(255, 217, 211); display: none" id="errorMsgDiv">Please correct the marked field(s) below.</div>
              
              <div style="position: relative; width: 100%; max-width: 260px; height: 40px; margin-top: 15px; display: inline-block">
                <input type="text" style="font-size: 13px; border: 1px solid #e0e0e0; border-radius: 4px; width: 100%; height: 100%; outline: none; padding: 5px 10px; box-sizing: border-box; color: #333; text-align: center; background-color: #f9f9f9" placeholder="Email" name="CONTACT_EMAIL" id="EMBED_FORM_EMAIL_LABEL">
              </div>
              
              <div style="position: relative; width: 100%; max-width: 260px; height: 40px; margin-top: 10px; display: inline-block">
                <input type="text" style="font-size: 13px; border: 1px solid #e0e0e0; border-radius: 4px; width: 100%; height: 100%; outline: none; padding: 5px 10px; box-sizing: border-box; color: #333; text-align: center; background-color: #f9f9f9" placeholder="Name" name="LASTNAME" id="EMBED_FORM_NAME_LABEL">
              </div>
              
              <div style="position: relative; width: 100%; max-width: 160px; height: 40px; margin: 20px 0 15px; display: inline-block">
                <input type="button" style="text-align: center; width: 100%; height: 100%; border: 0; color: #ffffff; border-radius: 20px; cursor: pointer; outline: none; font-size: 14px; font-weight: bold; background-color: #f6501c;" name="SIGNUP_SUBMIT_BUTTON" id="zcWebOptin" value="Join Now">
              </div>

              <!-- Hidden Inputs Zoho -->
              <input type="hidden" id="fieldBorder" value="">
              <input type="hidden" id="submitType" name="submitType" value="optinCustomView">
              <input type="hidden" id="emailReportId" name="emailReportId" value="">
              <input type="hidden" id="formType" name="formType" value="QuickForm">
              <input type="hidden" name="zx" id="cmpZuid" value="12ffbf24b">
              <input type="hidden" name="zcvers" value="3.0">
              <input type="hidden" name="oldListIds" id="allCheckedListIds" value="">
              <input type="hidden" id="mode" name="mode" value="OptinCreateView">
              <input type="hidden" id="zcld" name="zcld" value="">
              <input type="hidden" id="zctd" name="zctd" value="">
              <input type="hidden" id="document_domain" value="">
              <input type="hidden" id="zc_Url" value="qngp-zinc.maillist-manage.com">
              <input type="hidden" id="new_optin_response_in" value="0">
              <input type="hidden" id="duplicate_optin_response_in" value="0">
              <input type="hidden" name="zc_trackCode" id="zc_trackCode" value="ZCFORMVIEW">
              <input type="hidden" id="zc_formIx" name="zc_formIx" value="3zef4338b38ec299cb2a8d90d3b01b1df8f79118bb8f77f52de20312abcda9b656">
              <input type="hidden" id="viewFrom" value="URL_ACTION">
              <span style="display: none" id="dt_CONTACT_EMAIL">1,true,6,Lead Email,2</span>
              <span style="display: none" id="dt_FIRSTNAME">1,false,1,First Name,2</span>
              <span style="display: none" id="dt_LASTNAME">1,false,1,Last Name,2</span>
            </form>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 4. Popup & Overlay (Elemen Tunggal) -->
    <div id="zcOptinOverLay" oncontextmenu="return false"></div>
    <div id="zcOptinSuccessPopup">
      <span style="position: absolute; top: 10px; right: 12px; cursor: pointer;" id="closeSuccess">
        <img src="https://ma.zoho.com/images/videoclose.png" alt="close" style="width:14px;">
      </span>
      <div id="zcOptinSuccessPanel"></div>
    </div>
  </div>
</body>
</html>`;

  return (
    <iframe
      srcDoc={srcDoc}
      title="Zoho Optin Form"
      className="w-full h-[380px] border-0 overflow-hidden"
    />
  );
}

function YesNoToggle({ question, value, onChange }: { question: string, value: boolean | null, onChange: (val: boolean) => void }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border border-border/50 bg-white rounded-xl shadow-sm hover:border-primary/20 transition-colors">
      <p className="font-medium text-foreground text-sm sm:text-base flex-1 leading-snug">{question}</p>
      <div className="flex bg-muted/50 p-1.5 rounded-lg shrink-0 gap-1">
        <button
          onClick={() => onChange(true)}
          className={`px-5 py-2 rounded-md text-sm font-semibold transition-all ${value === true ? 'bg-primary text-primary-foreground shadow-md scale-[1.02]' : 'text-muted-foreground hover:text-foreground hover:bg-white/50'}`}
        >
          Ya
        </button>
        <button
          onClick={() => onChange(false)}
          className={`px-5 py-2 rounded-md text-sm font-semibold transition-all ${value === false ? 'bg-destructive text-destructive-foreground shadow-md scale-[1.02]' : 'text-muted-foreground hover:text-foreground hover:bg-white/50'}`}
        >
          Tidak
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Calculator State
  const [calcAnswers, setCalcAnswers] = useState<(number | null)[]>([null, null, null, null]);
  const [calcScore, setCalcScore] = useState<number | null>(null);

  const calcQuestions = [
    {
      label: "Kepemilikan Lisensi Kemnaker RI untuk Tim K3 Kebakaran",
      options: [
        { text: "Sudah Semua", score: 100 },
        { text: "Sebagian", score: 50 },
        { text: "Belum Ada", score: 0 },
      ]
    },
    {
      label: "Frekuensi Simulasi Evakuasi Kebakaran",
      options: [
        { text: "Kurang dari 1 tahun sekali", score: 100 },
        { text: "Lebih dari 1 tahun sekali", score: 50 },
        { text: "Belum pernah", score: 0 },
      ]
    },
    {
      label: "Rutinitas Tag Inspeksi APAR & Hidrant",
      options: [
        { text: "Rutin & terdokumentasi", score: 100 },
        { text: "Jarang / tidak konsisten", score: 50 },
        { text: "Tidak Ada", score: 0 },
      ]
    },
    {
      label: "Kelengkapan Dokumen Fire Risk Assessment",
      options: [
        { text: "Lengkap & mutakhir", score: 100 },
        { text: "Ada tapi sudah lama", score: 50 },
        { text: "Belum Ada", score: 0 },
      ]
    },
  ];

  const handleCalcAnswer = (qIndex: number, optIndex: number) => {
    setCalcScore(null);
    setCalcAnswers(prev => {
      const next = [...prev];
      next[qIndex] = optIndex;
      return next;
    });
  };

  const handleCalcSubmit = () => {
    const answered = calcAnswers.filter(a => a !== null);
    if (answered.length < calcQuestions.length) {
      toast.error("Mohon jawab semua pertanyaan terlebih dahulu.");
      return;
    }
    const total = calcAnswers.reduce<number>((sum, optIdx, qIdx) => {
      return sum + (calcQuestions[qIdx].options[optIdx as number]?.score ?? 0);
    }, 0);
    setCalcScore(Math.round(total / calcQuestions.length));
  };

  const scrollToDownload = () => {
    document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const scrollToConsultation = () => {
    document.getElementById('layanan')?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };


  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      {/* 1. Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-border/50 text-background bg-ring">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2">
              <img src={`${import.meta.env.BASE_URL}logo-rekapura.png`} alt="Rekapura" className="h-14 w-auto object-contain" />
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-[#fbf6e9]">
              <button onClick={() => document.getElementById('regulasi')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm font-semibold hover:text-primary transition-colors text-background">
                Regulasi
              </button>
              <button onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm font-semibold hover:text-primary transition-colors text-background">
                Self-Check
              </button>
              <button onClick={scrollToConsultation} className="text-sm font-semibold hover:text-primary transition-colors text-background">
                Layanan
              </button>
              <button 
                onClick={scrollToDownload}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5"
              >
                Unduh Panduan
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-foreground p-2">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-border"
            >
              <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                <button onClick={() => { document.getElementById('regulasi')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} className="text-left py-3 px-4 rounded-lg font-semibold text-foreground hover:bg-muted">Regulasi</button>
                <button onClick={() => { document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} className="text-left py-3 px-4 rounded-lg font-semibold text-foreground hover:bg-muted">Self-Check</button>
                <button onClick={scrollToConsultation} className="text-left py-3 px-4 rounded-lg font-semibold text-foreground hover:bg-muted">Layanan</button>
                <button onClick={scrollToDownload} className="mt-4 bg-accent text-accent-foreground py-3 px-4 rounded-lg font-bold text-center shadow-md">
                  Unduh Panduan
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* 2. Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Grainy noise texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            opacity: 0.45,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: '180px 180px',
            backgroundRepeat: 'repeat',
            mixBlendMode: 'multiply',
          }}
        />
        {/* Soft blur orbs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-8 border border-primary/20">
              <Shield className="w-4 h-4" />
              Together We Do Things Safer
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-8 leading-[1.1]">
              Master Cheatsheet & <span className="text-primary">Checklist Kepatuhan K3 Kebakaran</span> di Indonesia
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed">
              Akses ringkasan regulasi resmi, unduh panduan inspeksi, dan ukur tingkat kesiapan kepatuhan gedung/perusahaan Anda bersama REKAPURA.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={scrollToDownload}
                className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-accent/25 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 group"
              >
                Unduh E-Book Ringkasan Regulasi & Panduan
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={scrollToConsultation}
                className="w-full sm:w-auto bg-white border-2 border-border hover:border-primary hover:text-primary text-foreground px-8 py-4 rounded-xl text-lg font-bold shadow-sm transition-all flex items-center justify-center gap-2"
              >
                Konsultasi Ahli K3
              </button>
            </div>
            
          </motion.div>
        </div>
      </section>
      {/* 3. Regulasi & Sanksi Section */}
      <section id="regulasi" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">Landasan Hukum & Regulasi</h2>
            <p className="text-lg text-foreground/70">Kepatuhan K3 Kebakaran bukan sekadar opsional, melainkan mandat undang-undang yang mengikat setiap perusahaan di Indonesia.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-6 mb-16"
          >
            {[
              {
                id: "UU No. 1 Tahun 1970",
                title: "Keselamatan Kerja",
                desc: "Dasar hukum keselamatan kerja & kewajiban pengurus tempat kerja dalam mencegah bahaya kebakaran",
                req: "Wajib mencegah, mengurangi, dan memadamkan kebakaran.",
                Icon: Scale
              },
              {
                id: "Permenaker No. 04/MEN/1980",
                title: "Syarat Pemasangan & Pemeliharaan APAR",
                desc: "Syarat-syarat pemasangan, pemeliharaan, dan inspeksi APAR secara berkala",
                req: "Inspeksi rutin minimal 2 kali setahun, jarak penempatan maksimal 15 meter.",
                Icon: Flame
              },
              {
                id: "Kepmenaker No. KEP.186/MEN/1999",
                title: "Unit Penanggulangan Kebakaran",
                desc: "Kewajiban membentuk tim tanggap darurat kebakaran.",
                req: "Wajib memiliki Petugas, Regu, dan Ahli K3 Kebakaran bersertifikasi.",
                Icon: Users
              },
              {
                id: "Permenaker No. 02/MEN/1983",
                title: "Instalasi Alarm Kebakaran Otomatik",
                desc: "Standar teknis sistem peringatan dini kebakaran.",
                req: "Pengujian berkala sistem alarm dan detektor oleh Ahli K3.",
                Icon: BellRing
              }
            ].map((reg, i) => (
              <motion.div key={i} variants={itemVariants} className="bg-background border border-border/60 p-8 rounded-2xl hover:border-primary/30 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary mt-1">
                    <reg.Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-primary mb-1 block">{reg.id}</span>
                    <h3 className="text-xl font-bold text-foreground mb-2">{reg.title}</h3>
                    <p className="text-foreground/70 mb-4">{reg.desc}</p>
                    <div className="bg-white px-4 py-3 rounded-lg border border-border text-sm font-medium text-foreground flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{reg.req}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-red-50 border-2 border-destructive/20 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-lg shadow-destructive/5"
          >
            <div className="bg-destructive/10 p-5 rounded-full shrink-0">
              <AlertTriangle className="w-12 h-12 text-destructive" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-destructive mb-3">Risiko Ketidakpatuhan</h3>
              <p className="text-lg text-destructive/90 font-medium leading-relaxed">
                Mulai dari sanksi administratif, <span className="font-extrabold text-destructive bg-destructive/10 px-1 rounded">pembekuan izin operasional</span>, hingga <span className="font-extrabold text-destructive bg-destructive/10 px-1 rounded">penolakan klaim asuransi</span> saat terjadi insiden kebakaran. Jangan pertaruhkan aset dan nyawa.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      {/* 4. Compliance Gap Calculator */}
      <section id="audit" className="py-24 bg-background relative border-y border-border/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
              <BadgeAlert className="w-4 h-4" />
              Compliance Gap Calculator
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">Ukur Tingkat Kepatuhan K3 Kebakaran Perusahaan Anda</h2>
            <p className="text-lg text-foreground/70">Jawab 4 pertanyaan berikut untuk mendapatkan skor kepatuhan otomatis dan rekomendasi tindakan.</p>
          </div>

          <div className="space-y-5 mb-8">
            {calcQuestions.map((q, qIdx) => (
              <div key={qIdx} className="bg-white border border-border/60 rounded-2xl p-6 shadow-sm">
                <p className="font-bold text-foreground mb-4 flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-extrabold flex items-center justify-center">{qIdx + 1}</span>
                  {q.label}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => handleCalcAnswer(qIdx, optIdx)}
                      className={`px-4 py-3 rounded-xl text-sm font-semibold border-2 transition-all text-left sm:text-center ${
                        calcAnswers[qIdx] === optIdx
                          ? 'border-primary bg-primary/10 text-primary shadow-sm scale-[1.02]'
                          : 'border-border/50 bg-background text-foreground/70 hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <button
              onClick={handleCalcSubmit}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 rounded-xl text-lg font-bold shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5"
            >
              Hitung Tingkat Kepatuhan
            </button>
          </div>

          <AnimatePresence>
            {calcScore !== null && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="overflow-hidden"
              >
                {/* Score bar */}
                <div className="bg-white border border-border/60 rounded-2xl p-6 mb-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-foreground">Skor Kepatuhan Anda</span>
                    <span className={`text-2xl font-extrabold ${calcScore < 60 ? 'text-red-600' : calcScore <= 80 ? 'text-yellow-600' : 'text-emerald-600'}`}>{calcScore}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${calcScore}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" as const }}
                      className={`h-3 rounded-full ${calcScore < 60 ? 'bg-red-500' : calcScore <= 80 ? 'bg-yellow-500' : 'bg-emerald-500'}`}
                    />
                  </div>
                </div>

                {/* Result card */}
                {calcScore < 60 && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className="flex-1">
                      <span className="inline-block bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-full mb-3 tracking-wide uppercase">RISIKO TINGGI — Gagal Standar Regulasi</span>
                      <p className="text-red-800 font-medium leading-relaxed">Perusahaan Anda berpotensi dikenai <strong>sanksi administratif Disnaker</strong>, pembekuan izin operasional, dan <strong>penolakan klaim asuransi</strong> apabila terjadi insiden kebakaran. Segera lakukan audit dan pemenuhan standar K3.</p>
                    </div>
                    <a href="https://wa.link/qokig0" target="_blank" rel="noreferrer"
                      className="shrink-0 bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-xl font-bold shadow-md transition-transform hover:scale-105 text-center whitespace-nowrap">
                      Jadwalkan Audit / Konsultasi<br/>Gratis via WhatsApp
                    </a>
                  </div>
                )}

                {calcScore >= 60 && calcScore <= 80 && (
                  <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className="flex-1">
                      <span className="inline-block bg-yellow-500 text-white text-xs font-extrabold px-3 py-1 rounded-full mb-3 tracking-wide uppercase">PERLU PERBAIKAN</span>
                      <p className="text-yellow-900 font-medium leading-relaxed">Fondasi kepatuhan sudah ada, namun terdapat celah yang perlu segera ditutup agar perusahaan Anda memenuhi seluruh standar regulasi K3 Kebakaran Kemnaker RI.</p>
                    </div>
                    <a href="https://wa.link/qokig0" target="_blank" rel="noreferrer"
                      className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl font-bold shadow-md transition-transform hover:scale-105 text-center whitespace-nowrap">
                      Konsultasi In-House<br/>Training Rekapura
                    </a>
                  </div>
                )}

                {calcScore > 80 && (
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className="flex-1">
                      <span className="inline-block bg-emerald-600 text-white text-xs font-extrabold px-3 py-1 rounded-full mb-3 tracking-wide uppercase">PATUH STANDAR</span>
                      <p className="text-emerald-900 font-medium leading-relaxed">Perusahaan Anda sudah memenuhi standar kepatuhan K3 Kebakaran yang baik. Pastikan sertifikasi dan dokumen selalu diperbarui sebelum masa berlakunya habis.</p>
                    </div>
                    <a href="https://wa.link/qokig0" target="_blank" rel="noreferrer"
                      className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold shadow-md transition-transform hover:scale-105 text-center whitespace-nowrap">
                      Hubungi Rekapura untuk<br/>Perpanjangan Lisensi
                    </a>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      {/* 5. Lead Magnet Download Section */}
      <section id="download" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 font-semibold text-sm mb-6 border border-white/20">
                <Download className="w-4 h-4" />
                Gratis untuk Profesional K3
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">Unduh Ebook & Master Checklist K3 Kebakaran Gratis</h2>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Dapatkan panduan praktis pelaksanaan inspeksi APAR, hidran, dan alarm kebakaran beserta checklist standar Kemnaker RI yang dapat langsung Anda terapkan di perusahaan.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Ringkasan Regulasi K3 Kebakaran Terkini",
                  "Template Checklist Inspeksi APAR & Alarm",
                  "Langkah Persiapan Audit Eksternal",
                  "Panduan Pembentukan Tim Tanggap Darurat"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium text-lg text-white/90">
                    <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-2xl text-foreground flex flex-col justify-center items-center overflow-hidden">
              <ZohoOptinForm />
            </div>
          </div>
        </div>
      </section>
      {/* 6. Layanan REKAPURA Section */}
      <section id="layanan" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">Butuh Bantuan Memenuhi Standar K3 Kebakaran Perusahaan Anda?</h2>
            <p className="text-lg text-foreground/70">REKAPURA menyediakan layanan end-to-end untuk memastikan perusahaan Anda aman, patuh regulasi, dan siap menghadapi audit.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <BadgeAlert className="w-8 h-8" />,
                title: "Pelatihan & Sertifikasi K3 Kebakaran Kemnaker RI",
                desc: "Kelas sertifikasi resmi untuk Kelas D (Petugas), Kelas C (Regu), Kelas B (Koordinator), dan Kelas A (Ahli K3)."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "In-House Training & Simulasi Evakuasi",
                desc: "Pelatihan praktis penggunaan APAR, hidran, dan simulasi tanggap darurat evakuasi khusus di lokasi gedung Anda."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Riksa Uji Sistem Proteksi Kebakaran",
                desc: "Pengujian kelaikan sistem proteksi kebakaran aktif dan pasif sesuai standar regulasi yang berlaku, lengkap dengan penerbitan Surat Keterangan (Suket) serta Sertifikat Kelaikan resmi dari Disnaker"
              }
            ].map((service, i) => (
              <div key={i} className="bg-background border border-border p-8 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-extrabold text-foreground mb-4">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed font-medium">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center bg-background rounded-3xl p-10 md:p-16 border border-border/60">
            <h3 className="text-2xl font-bold mb-6">Punya pertanyaan spesifik mengenai layanan kami atau kepatuhan di gedung Anda?</h3>
            <a 
              href="https://wa.link/qokig0"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-primary/20 transition-all hover:-translate-y-1"
            >
              <Phone className="w-5 h-5" />
              Konsultasi Gratis via WhatsApp Rekapura
            </a>
          </div>
        </div>
      </section>
      {/* 7. Footer */}
      <footer className="bg-foreground text-background py-16 border-t-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-white uppercase">
                  Rekapura
                </span>
              </div>
              <p className="text-white/60 max-w-md font-medium leading-relaxed">Together We Do Things Safer</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Kontak Kami</h4>
              <ul className="space-y-4">
                <li>
                  <a href="mailto:rekapura@gmail.com" className="text-white/60 hover:text-white transition-colors flex items-center gap-3 font-medium">
                    <Mail className="w-5 h-5" />
                    rekapura@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+62225416356" className="text-white/60 hover:text-white transition-colors flex items-center gap-3 font-medium">
                    <Phone className="w-5 h-5" />
                    +62 22 5416356
                  </a>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Tautan Legal</h4>
              <ul className="space-y-4">
                <li>
                  <Link href="#" className="text-white/60 hover:text-white transition-colors font-medium">
                    Kebijakan Privasi
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-white/60 hover:text-white transition-colors font-medium">
                    Syarat & Ketentuan
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm font-medium">
            <p>Copyright © 2024 REKAPURA. All rights reserved.</p>
            <p>Dibangun untuk Kepatuhan & Keselamatan Indonesia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
