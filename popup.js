document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('fontToggle');

    // ۱. خواندن وضعیت ذخیره شده هنگام باز شدن پاپ‌آپ
    chrome.storage.local.get(["fontEnabled"], function(result) {
        // اگر تنظیم نشده بود، پیش‌فرض true باشد
        toggle.checked = result.fontEnabled !== undefined ? result.fontEnabled : true;
    });

    // ۲. وقتی دکمه تغییر کرد
    toggle.addEventListener('change', function() {
        const isEnabled = toggle.checked;

        // الف) ذخیره در حافظه
        chrome.storage.local.set({ "fontEnabled": isEnabled });

        // ب) ارسال پیام به تب‌های باز برای اعمال آنی تغییرات
        chrome.tabs.query({}, function(tabs) {
            tabs.forEach(function(tab) {
                chrome.tabs.sendMessage(tab.id, {
                    action: "toggleFont",
                    state: isEnabled
                }).catch(() => {
                    // خطاها را نادیده بگیر (مثلاً اگر تب هوش مصنوعی نباشد)
                });
            });
        });
    });
});