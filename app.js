(() => {
  // สร้างตัวแปรเพื่ออ้างอิงถึงองค์ประกอบ HTML
  const openNav = document.querySelector(".open-menu"), // ปุ่มเปิดเมนู (ไอคอนแฮมเบอร์เกอร์)
    closeNav = document.querySelector(".close-menu"), // ปุ่มปิดเมนู (ไอคอนกากบาท)
    navMenu = document.querySelector(".nav-links-continer"), // เมนูนำทางทั้งหมด
    navOverlay = document.querySelector(".nav-overlay"), // พื้นหลังซ้อนทับเมื่อเมนูเปิด
    mediaSize = 992; // ขนาดหน้าจอสำหรับเมนูแบบมือถือ (หน่วยเป็นพิกเซล)

  // เพิ่มตัวรับฟังเหตุการณ์ (Event Listener) เมื่อมีการ 'click'
  // เมื่อคลิกที่ปุ่มเปิด ปิด หรือโอเวอร์เลย์ จะเรียกใช้ฟังก์ชัน toggleMenu()
  openNav.addEventListener("click", toggleMenu);
  closeNav.addEventListener("click", toggleMenu);
  navOverlay.addEventListener("click", toggleMenu);

  // ฟังก์ชันสำหรับเปิดและปิดเมนูหลัก
  
  function toggleMenu() {
    // สลับคลาส 'open' บนเมนูหลัก
    // ถ้าเมนูมีคลาส 'open' อยู่แล้ว จะลบออก แต่ถ้าไม่มี จะเพิ่มเข้าไป
    navMenu.classList.toggle("open");
    // สลับคลาส 'active' บนโอเวอร์เลย์ (พื้นหลังสีเข้ม)
    navOverlay.classList.toggle("active");
  }

  // ใช้ Event Delegation เพื่อจัดการการคลิกบนเมนูย่อย (dropdown)
  // โดยการรับฟังการคลิกที่ navMenu
  navMenu.addEventListener("click", (event) => {
    // ตรวจสอบว่าองค์ประกอบที่ถูกคลิกมีคุณสมบัติ 'data-toggle'
    // และความกว้างของหน้าจอเล็กกว่าหรือเท่ากับ mediaSize
    if (
      event.target.hasAttribute("data-toggle") &&
      window.innerWidth <= mediaSize
    ) {
      // ป้องกันการทำงานเริ่มต้นของลิงก์ เช่น การเปลี่ยนหน้า
      event.preventDefault();

      // หาองค์ประกอบแม่ที่ใกล้ที่สุดที่มีคลาส "nav-link-item"
      const dropdownMenuBranch = event.target.closest(".nav-link-item");

      // ถ้าหาองค์ประกอบ dropdownMenuBranch เจอ
      if (dropdownMenuBranch) {
        // หาเมนูย่อยที่กำลังเปิดอยู่ (มีคลาส 'active')
        const activeDropdown = navMenu.querySelector(".nav-link-item.active");

        // ถ้ามีเมนูย่อยอื่นกำลังเปิดอยู่และไม่ใช่เมนูที่กำลังจะเปิด ให้ปิดเมนูนั้น
        if (activeDropdown && activeDropdown !== dropdownMenuBranch) {
          collapseDropdownMenu(activeDropdown);
        }

        // สลับคลาส 'active' บนเมนูย่อยที่ถูกคลิก
        dropdownMenuBranch.classList.toggle("active");

        // จัดการความสูงของเมนูย่อยเพื่อสร้างเอฟเฟกต์การขยายและยุบตัว
        const dropdownMenu = dropdownMenuBranch.querySelector(".dropdown-menu");

        // ถ้าเมนูย่อยมีคลาส 'active' (กำลังเปิด)
        if (dropdownMenuBranch.classList.contains("active")) {
          // ตั้งค่า maxHeight ให้เท่ากับความสูงทั้งหมดของเนื้อหา เพื่อให้มันขยายออกมาอย่างราบรื่น
          dropdownMenu.style.maxHeight = dropdownMenu.scrollHeight + "px";
        } else {
          // ถ้ากำลังจะปิด ให้ตั้งค่า maxHeight เป็น 0 เพื่อให้มันยุบตัว
          dropdownMenu.style.maxHeight = "0";
        }
      }
    }
  });

  // ฟังก์ชันสำหรับยุบเมนูย่อย
  function collapseDropdownMenu(element) {
    // ตรวจสอบว่ามีองค์ประกอบถูกส่งเข้ามาในฟังก์ชัน
    if (element) {
      // ลบคลาส 'active' ออกจากเมนูย่อย
      element.classList.remove("active");
      // หาเมนูย่อยที่อยู่ภายในองค์ประกอบที่ส่งเข้ามา
      const dropdownMenu = element.querySelector(".dropdown-menu");
      // ถ้าหาเมนูย่อยเจอ ให้ตั้งค่า maxHeight เป็น 0
      if (dropdownMenu) {
        dropdownMenu.style.maxHeight = "0";
      }
    }
  }
})();
