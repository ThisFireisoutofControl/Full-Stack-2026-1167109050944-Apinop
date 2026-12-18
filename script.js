    const contactBtn = document.getElementById('contactBtn');
    const modal      = document.getElementById('contactModal');
    const closeBtn   = document.getElementById('closeBtn');
    const form       = document.getElementById('contactForm');

    function openModal() {
      contactBtn.hidden = true;   // ปุ่มหาย
      modal.hidden = false;       // แสดง pop-up
      document.getElementById('name').focus();
    }

    function closeModal() {
      modal.hidden = true;
      contactBtn.classList.remove('loading');
      contactBtn.hidden = false;  // คืนปุ่มกลับมา เพื่อให้เปิดใหม่ได้
    }

    // กดปุ่ม -> แสดง spinner -> เสร็จแล้วปุ่มหาย + เปิด pop-up
    contactBtn.addEventListener('click', () => {
      contactBtn.classList.add('loading');
      setTimeout(openModal, 1500);
    });

    // ปิด pop-up: ปุ่ม X, คลิกพื้นหลัง, กด Esc
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    // กด "ส่งข้อความ"
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('ส่งข้อความเสร็จสิ้น');
      form.reset();
      closeModal();
      showToast();   // โค้ดบรรทัดนี้ทำงานหลังกด OK ใน alert
    });

    // แจ้งเตือนมุมกลางล่าง แสดง 3 วินาทีแล้วหายไป
    let toastTimer;
    function showToast() {
      const toast = document.getElementById('toast');
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    }