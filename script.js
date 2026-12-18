// مفاتيح مخصصة للموقع حتى لا تختلط بياناته مع بيانات مواقع أخرى
const draftKey = "azdehar_quote_draft";
const emailKey = "azdehar_demo_email";

// نموذج عرض السعر: يعمل فقط في الصفحة الرئيسية
const quoteForm = document.getElementById("quote-form");
if (quoteForm) {
    const status = document.getElementById("draft-status");
    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const type = document.getElementById("type");
    const message = document.getElementById("msg");

    // استرجاع المسودة عند تحميل الصفحة وتحويل JSON إلى كائن
    try {
        const saved = localStorage.getItem(draftKey);
        if (saved) {
            const draft = JSON.parse(saved);
            name.value = draft.name || "";
            phone.value = draft.phone || "";
            type.value = draft.type || "المطابخ";
            message.value = draft.message || "";
            status.textContent = "تم استرجاع مسودتك المحفوظة.";
        }
    } catch (error) {
        status.textContent = "التخزين المحلي غير متاح أو المسودة غير صالحة.";
    }

    // منع إرسال النموذج وحفظ البيانات محلياً فقط
    quoteForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const draft = {
            name: name.value,
            phone: phone.value,
            type: type.value,
            message: message.value
        };
        try {
            localStorage.setItem(draftKey, JSON.stringify(draft));
            status.textContent = "تم حفظ المسودة في هذا المتصفح، ولم تُرسل إلى الشركة.";
        } catch (error) {
            status.textContent = "تعذر حفظ المسودة. تأكد من السماح بالتخزين المحلي.";
        }
    });

    // مسح الحقول والمسودة من التخزين المحلي
    quoteForm.addEventListener("reset", function () {
        try {
            localStorage.removeItem(draftKey);
            status.textContent = "تم حذف المسودة المحفوظة.";
        } catch (error) {
            status.textContent = "تعذر حذف البيانات المخزنة.";
        }
    });
}

// صفحة الدخول التجريبية: تذكر البريد فقط عند اختيار المستخدم
const loginForm = document.getElementById("login-form");
if (loginForm) {
    const email = document.getElementById("email");
    const remember = document.getElementById("remember-email");
    const loginStatus = document.getElementById("login-status");
    try {
        const savedEmail = localStorage.getItem(emailKey);
        if (savedEmail) {
            email.value = savedEmail;
            remember.checked = true;
        }
    } catch (error) {
        loginStatus.textContent = "التخزين المحلي غير متاح.";
    }

    // حذف البريد فور إلغاء خيار التذكر
    remember.addEventListener("change", function () {
        if (!remember.checked) {
            try {
                localStorage.removeItem(emailKey);
            } catch (error) {
                loginStatus.textContent = "تعذر حذف البريد المحفوظ.";
            }
        }
    });

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        try {
            if (remember.checked) {
                localStorage.setItem(emailKey, email.value);
            } else {
                localStorage.removeItem(emailKey);
            }
        } catch (error) {
            loginStatus.textContent = "لم يتم حفظ البريد.";
        }
        // لا نقرأ كلمة المرور ولا نحفظها. الانتقال للواجهة تجريبي فقط.
        window.location.href = "index.html";
    });
}

// على شاشات اللمس: اللمسة الأولى تعرض الوصف والثانية تفتح الصورة
const photos = document.querySelectorAll(".collection .photo");
photos.forEach(function (photo) {
    photo.addEventListener("click", function (event) {
        if (window.matchMedia("(hover: none)").matches &&
            !photo.classList.contains("show-description")) {
            event.preventDefault();
            photos.forEach(function (item) {
                item.classList.remove("show-description");
            });
            photo.classList.add("show-description");
        }
    });
});

// إخفاء وصف الصورة عند اللمس خارج المعرض
document.addEventListener("click", function (event) {
    if (!event.target.closest(".collection .photo")) {
        photos.forEach(function (photo) {
            photo.classList.remove("show-description");
        });
    }
});

// كتابة اسم الشركة حرفاً حرفاً مرة واحدة عند فتح الصفحة
const companyTyping = document.getElementById("company-typing");
if (companyTyping && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const companyName = companyTyping.textContent;
    let letter = 0;
    companyTyping.textContent = "";

    // تتوقف دالة الكتابة بعد اكتمال الاسم؛ المؤشر مستقل في CSS
    function typeCompanyName() {
        if (letter < companyName.length) {
            letter++;
            companyTyping.textContent = companyName.slice(0, letter);
            setTimeout(typeCompanyName, 75);
        }
    }
    setTimeout(typeCompanyName, 300);
}

// زر إظهار وإخفاء كلمة المرور دون حفظها أو إرسالها
const togglePassword = document.getElementById("toggle-password");
if (togglePassword) {
    togglePassword.addEventListener("click", function () {
        const passwordField = document.getElementById("password");
        const hidden = passwordField.type === "password";
        passwordField.type = hidden ? "text" : "password";
        togglePassword.textContent = hidden ? "إخفاء" : "إظهار";
        togglePassword.setAttribute("aria-pressed", String(hidden));
    });
}
