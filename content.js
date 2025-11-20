// ۱. تزریق لینک فونت (همیشه لود می‌شود اما اعمال نمی‌شود مگر کلاس باشد)
const link = document.createElement("link");
link.href = "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap";
link.type = "text/css";
link.rel = "stylesheet";
document.head.appendChild(link);

// ۲. تابعی برای فعال/غیرفعال کردن کلاس در بادی سایت
function updateState(isEnabled) {
    if (isEnabled) {
        document.body.classList.add("fa-font-enabled");
    } else {
        document.body.classList.remove("fa-font-enabled");
    }
}

// ۳. وقتی صفحه باز می‌شود، وضعیت ذخیره شده را چک کن
chrome.storage.local.get(["fontEnabled"], function(result) {
    // اگر بار اول است و تنظیمی نیست، پیش‌فرض روشن باشد (true)
    const isEnabled = result.fontEnabled !== undefined ? result.fontEnabled : true;
    updateState(isEnabled);
});

// ۴. گوش دادن به پیام از سمت پاپ‌آپ (وقتی کاربر دکمه را می‌زند)
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === "toggleFont") {
        updateState(request.state);
    }
});