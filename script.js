// Kullanıcı girişi için sahte bilgiler
const fakeUser = {
    email: "test@example.com",
    password: "123456"
  };
  
  // Giriş yap butonu
  function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
  
    if (!email || !password) {
      showMessage("Lütfen tüm alanları doldurun!", "error");
      return;
    }
  
    if (email === fakeUser.email && password === fakeUser.password) {
      showMessage("Giriş başarılı! Hoş geldiniz.", "success");
    } else {
      showMessage("Hatalı email veya şifre!", "error");
    }
  }
  
  // Kayıt ol butonu
  function register() {
    showMessage("Kayıt olma özelliği yakında eklenecek!", "info");
  }
  
  // Mesaj gösterme fonksiyonu
  function showMessage(message, type) {
    const container = document.querySelector(".main-box");
  
    // Eski mesajları sil
    const oldMessage = document.querySelector(".alert");
    if (oldMessage) oldMessage.remove();
  
    // Yeni mesaj kutusu oluştur
    const alertBox = document.createElement("div");
    alertBox.classList.add("alert", type);
    alertBox.textContent = message;
  
    container.prepend(alertBox);
  
    // 3 saniye sonra otomatik kaybolsun
    setTimeout(() => {
      alertBox.remove();
    }, 3000);
  }