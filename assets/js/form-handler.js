document.addEventListener('DOMContentLoaded', () => {
  setupGoogleFormsHandler();
  injectSidebarWhatsAppCTA();
  setupDynamicWhatsApp();
});

// 2. Kurs sayfalarındaki formun içine alternatif WhatsApp butonu ekle
function injectSidebarWhatsAppCTA() {
  const courseForms = document.querySelectorAll('#kayit-formu, .sticky-reg-card form');
  courseForms.forEach(form => {
    if (form.querySelector('.sidebar-wa-container')) return;

    const waContainer = document.createElement('div');
    waContainer.className = 'sidebar-wa-container';
    waContainer.innerHTML = `
      <div class="form-divider-text"><span>VEYA</span></div>
      <a href="https://wa.me/905445098606" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-cta sidebar-wa-btn" aria-label="WhatsApp ile Hemen Bilgi Alın">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
        <span>WhatsApp ile Hızlı Başvur</span>
      </a>
    `;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn && submitBtn.nextSibling) {
      submitBtn.parentNode.insertBefore(waContainer, submitBtn.nextSibling);
    } else {
      form.appendChild(waContainer);
    }
  });
}

// 3. WhatsApp başvuru mesajını bulunulan kurs sayfasına göre dinamik özelleştir
function setupDynamicWhatsApp() {
  const phone = '905445098606';
  let courseTitle = '';

  const courseInput = document.querySelector('input[name="entry.2019287352"]');
  const h1 = document.querySelector('h1');

  if (courseInput && courseInput.value && !courseInput.value.includes('İletişim') && !courseInput.value.includes('Genel')) {
    courseTitle = courseInput.value.replace(/\(kurs\.tc\)/g, '').trim();
  } else if (h1) {
    courseTitle = h1.textContent.trim().replace(/\s+/g, ' ');
  }

  const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');
  let defaultMessage = 'Merhaba, kurs.tc üzerinden ağır ve tehlikeli işler eğitimi ve sertifikası hakkında bilgi almak için yazmıştım.';
  if (courseTitle && !isHome) {
    defaultMessage = `Merhaba, ${courseTitle} hakkında bilgi ve kayıt için yazmıştım.`;
  }

  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(defaultMessage)}`;

  document.querySelectorAll('a[href*="wa.me"], .btn-whatsapp, .sidebar-wa-btn, a[data-whatsapp="true"]').forEach(btn => {
    btn.href = waUrl;
    if (btn.dataset.waBound === '1') return;
    btn.dataset.waBound = '1';
    btn.addEventListener('click', () => {
      try {
        if (typeof gtag === 'function') {
          gtag('event', 'conversion', {
            'send_to': 'AW-18578694080/1AliCOG7qL8dEMC_gZtF',
            'event_category': 'whatsapp',
            'event_label': courseTitle || 'Genel WhatsApp'
          });
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          'event': 'whatsapp_click',
          'course_name': courseTitle || 'Genel'
        });
      } catch (err) {
        console.warn('WhatsApp tracking error:', err);
      }
    });
  });
}

// 4. Headless Google Forms gönderim motoru (Yalnızca gerçek gönderim başarısında dönüşüm üretir)
function setupGoogleFormsHandler() {
  const forms = document.querySelectorAll('form[data-headless-form="true"]');
  if (forms.length === 0) return;

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (form.dataset.submitting === '1') return;
      if (typeof form.reportValidity === 'function' && !form.reportValidity()) return;

      form.dataset.submitting = '1';

      // Google Forms kaynak etiketleme (kurs.tc takibi)
      try {
        const courseInput = form.querySelector('input[name="entry.2019287352"]');
        if (courseInput && !courseInput.value.includes('(kurs.tc)')) {
          courseInput.value = courseInput.value ? `${courseInput.value} (kurs.tc)` : 'Genel Başvuru (kurs.tc)';
        }
        const messageTextarea = form.querySelector('textarea');
        if (messageTextarea && messageTextarea.value.trim() && !messageTextarea.value.includes('(kurs.tc)')) {
          messageTextarea.value = `${messageTextarea.value} (kurs.tc)`;
        }
      } catch (tagErr) {
        console.warn('Form tag error:', tagErr);
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Gönder';
      const fullName = form.querySelector('input[name="entry.1633062460"]')?.value || 'Değerli Kursiyerimiz';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin-icon">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
          </svg>
          Kaydediliyor...
        `;
      }

      const payload = new URLSearchParams(new FormData(form));
      const submissionId = 'lead_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);

      fetch(form.action, {
        method: 'POST',
        mode: 'no-cors',
        body: payload
      })
        .then(() => {
          // Yalnızca gönderim başarılı olduğunda tekil dönüşüm olayı üret
          try {
            if (typeof gtag === 'function') {
              gtag('event', 'conversion', {
                'send_to': 'AW-18578694080/uhgmCOv9p78dEMC_gZtF',
                'transaction_id': submissionId,
                'value': 2500.0,
                'currency': 'TRY',
                'event_category': 'lead',
                'event_label': 'Kurs Basvuru Formu'
              });
              gtag('event', 'generate_lead', {
                'event_id': submissionId,
                'value': 2500,
                'currency': 'TRY'
              });
            }
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              'event': 'form_submission',
              'submission_id': submissionId,
              'form_name': 'Kurs Basvuru Formu'
            });
          } catch (err) {
            console.error('Tracking error:', err);
          }

          form.reset();
          if (typeof window.closeCourseModal === 'function') {
            window.closeCourseModal();
          }
          const whInfo = typeof window.getWorkingHoursInfo === 'function' ? window.getWorkingHoursInfo() : null;
          const callInfo = whInfo ? (whInfo.isOpen ? 'Mesai saatleri içerisindeyiz; eğitim danışmanımız hemen sizinle iletişime geçecektir.' : `${whInfo.nextCallText}`) : 'En kısa sürede sizinle iletişime geçilecektir.';

          showToast(
            'Ön Kaydınız Alındı!',
            `Sayın ${fullName}, ön kaydınız eğitim danışmanımıza başarıyla iletildi. ${callInfo}`
          );
        })
        .catch(() => {
          // Bağlantı hatası / iptal durumunda formu koru, dönüşüm üretme
          showToast(
            'Gönderim Tamamlanamadı',
            'İnternet bağlantınızı kontrol edip tekrar deneyin veya doğrudan (0544) 509 86 06 üzerinden bize ulaşın.'
          );
        })
        .finally(() => {
          form.dataset.submitting = '0';
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
        });
    });
  });
}

// 5. Toast Bildirim Kutusu
let toastTimer = null;

function showToast(title, message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast-notification';
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.innerHTML = `
      <div class="toast-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <div class="toast-content">
        <div class="toast-title" id="toast-title">İşlem Başarılı</div>
        <div class="toast-desc" id="toast-desc">Bildirim açıklaması</div>
      </div>
      <button type="button" class="toast-close-btn" id="toast-close-btn" aria-label="Bildirimi Kapat">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="toast-progress-bar" id="toast-progress-bar"></div>
    `;
    document.body.appendChild(toast);

    toast.querySelector('#toast-close-btn').addEventListener('click', () => {
      toast.classList.remove('show');
      if (toastTimer) clearTimeout(toastTimer);
    });

    toast.addEventListener('mouseenter', () => {
      if (toastTimer) clearTimeout(toastTimer);
    });
    toast.addEventListener('mouseleave', () => {
      if (toast.classList.contains('show')) {
        toastTimer = setTimeout(() => {
          toast.classList.remove('show');
        }, 3500);
      }
    });
  }

  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-desc').textContent = message;

  if (toastTimer) clearTimeout(toastTimer);

  const progressBar = document.getElementById('toast-progress-bar');
  if (progressBar) {
    progressBar.style.transition = 'none';
    progressBar.style.width = '100%';
    void progressBar.offsetWidth;
    progressBar.style.transition = 'width 10s linear';
    progressBar.style.width = '0%';
  }

  toast.classList.add('show');

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 10000);
}

// 6. Global Modal İşlemleri
window.openCourseModal = function (courseName) {
  const modal = document.getElementById('courseModal');
  if (!modal) return;

  const courseInput = modal.querySelector('input[name="entry.2019287352"]');
  const courseBadge = modal.querySelector('#modalCourseNameBadge');

  if (courseInput && courseName) {
    courseInput.value = courseName;
  }
  if (courseBadge && courseName) {
    courseBadge.textContent = courseName;
  }

  if (typeof window.updateModalCourseQuota === 'function' && courseName) {
    window.updateModalCourseQuota(courseName);
  }

  modal.style.display = 'flex';
};

window.closeCourseModal = function () {
  const modal = document.getElementById('courseModal');
  if (modal) modal.style.display = 'none';
};

// 7. Kursiyer Yorum / Görüş Bildir Modalı (Doğrudan Google Form'a bağlanır)
document.addEventListener('DOMContentLoaded', () => {
  const tGrid = document.querySelector('.testimonials-grid');
  if (!tGrid) return;

  const h1 = document.querySelector('h1');
  const defaultCourse = h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : '';

  if (!document.getElementById('openReviewModalBtn')) {
    const ctaWrap = document.createElement('div');
    ctaWrap.style.cssText = 'margin-top: 1.25rem; display: flex; justify-content: flex-end;';
    ctaWrap.innerHTML = `
      <button type="button" id="openReviewModalBtn" class="btn btn-outline" style="min-height: 44px; font-size: 0.92rem; padding: 0.55rem 1.1rem; border: 1.5px solid #1A365D; color: #1A365D; background: #FFFFFF; border-radius: 8px; cursor: pointer; font-weight: 700;">
        ✍️ Kendi Yorumunuzu / Görüşünüzü Bildirin
      </button>
    `;
    tGrid.parentNode.insertBefore(ctaWrap, tGrid.nextSibling);
  }

  let rModal = document.getElementById('reviewModal');
  if (!rModal) {
    rModal = document.createElement('div');
    rModal.id = 'reviewModal';
    rModal.style.cssText = 'display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.65); z-index: 9999; align-items: center; justify-content: center; padding: 1rem;';
    rModal.innerHTML = `
      <div style="background: #FFFFFF; border-radius: 16px; max-width: 520px; width: 100%; padding: 1.75rem; position: relative; box-shadow: 0 20px 45px rgba(15,23,42,0.25); max-height: 92vh; overflow-y: auto;">
        <button type="button" id="closeReviewModalBtn" aria-label="Pencereyi Kapat" style="position: absolute; top: 12px; right: 14px; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #475569; min-width: 44px; min-height: 44px;">&times;</button>
        <h3 style="font-size: 1.25rem; font-weight: 800; color: #0F172A; margin-bottom: 0.35rem;">Kursiyer Görüş ve Değerlendirme</h3>
        <p style="font-size: 0.88rem; color: #475569; margin-bottom: 1.1rem; line-height: 1.5;">Aldığınız eğitim hakkındaki deneyiminizi paylaşın. Gizlilik için isminiz baş harfleriyle (örn. Ahmet K.) yayınlanır.</p>
        <form id="reviewSubmitForm">
          <div style="margin-bottom: 0.85rem;">
            <label for="revName" style="display: block; font-weight: 700; font-size: 0.88rem; color: #0F172A; margin-bottom: 0.3rem;">Adınız ve Soyadınız *</label>
            <input id="revName" name="entry.338664342" type="text" required class="form-control" autocomplete="name" placeholder="Örn: Mustafa Demir">
          </div>
          <div style="margin-bottom: 0.85rem;">
            <label for="revCourse" style="display: block; font-weight: 700; font-size: 0.88rem; color: #0F172A; margin-bottom: 0.3rem;">Katıldığınız Kurs / Branş *</label>
            <input id="revCourse" name="entry.1667314716" type="text" required class="form-control" value="${defaultCourse.replace(/"/g, '&quot;')}">
          </div>
          <div style="margin-bottom: 0.85rem;">
            <label for="revRole" style="display: block; font-weight: 700; font-size: 0.88rem; color: #0F172A; margin-bottom: 0.3rem;">Göreviniz / Şehir (İsteğe Bağlı)</label>
            <input id="revRole" name="entry.811279266" type="text" class="form-control" placeholder="Örn: Kaynakçı / Ankara">
          </div>
          <div style="margin-bottom: 0.85rem;">
            <label for="revComment" style="display: block; font-weight: 700; font-size: 0.88rem; color: #0F172A; margin-bottom: 0.3rem;">Eğitim Hakkındaki Görüşünüz *</label>
            <textarea id="revComment" name="entry.729010398" rows="3" required class="form-control" style="height: auto; padding: 0.75rem 1rem;" placeholder="Eğitim süreci ve belge teslimi hakkındaki deneyiminiz..."></textarea>
          </div>
          <div style="margin-bottom: 1rem;">
            <label style="display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.84rem; color: #334155; cursor: pointer;">
              <input type="checkbox" name="entry.1615572273" required value='Evet "Yorumumun adımın baş harfleriyle (örn. Mehmet Y.) kurs.tc üzerinde yayınlanmasına izin veriyorum."' style="margin-top: 3px; min-width: 18px; min-height: 18px;">
              <span>Yorumumun adımın baş harfleriyle kurs.tc üzerinde yayınlanmasına izin veriyorum.</span>
            </label>
          </div>
          <button type="submit" class="btn btn-primary btn-block" style="width: 100%; min-height: 46px;">Görüşümü Gönder</button>
        </form>
      </div>
    `;
    document.body.appendChild(rModal);

    const openBtn = document.getElementById('openReviewModalBtn');
    const closeBtn = document.getElementById('closeReviewModalBtn');
    openBtn?.addEventListener('click', () => { rModal.style.display = 'flex'; });
    closeBtn?.addEventListener('click', () => { rModal.style.display = 'none'; });
    rModal.addEventListener('click', (e) => { if (e.target === rModal) rModal.style.display = 'none'; });

    const rForm = document.getElementById('reviewSubmitForm');
    rForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!rForm.reportValidity()) return;
      const btn = rForm.querySelector('button[type="submit"]');
      const orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Gönderiliyor...';

      fetch('https://docs.google.com/forms/d/e/1FAIpQLSfPDBfvpVe8XLV7gRIvlaN0koReJL2861IK-0xSGifTUKumng/formResponse', {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(new FormData(rForm))
      })
        .then(() => {
          rForm.reset();
          rModal.style.display = 'none';
          showToast('Teşekkür Ederiz!', 'Görüşünüz başarıyla iletildi. Kayıt kontrolünün ardından yayınlanacaktır.');
        })
        .catch(() => {
          showToast('Gönderim Başarısız', 'Bağlantınızı kontrol edip lütfen tekrar deneyin.');
        })
        .finally(() => {
          btn.disabled = false;
          btn.textContent = orig;
        });
    });
  }
});
