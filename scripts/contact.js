/* ==========================================================================
   COS 106 - CONTACT INPUT VALIDATION & REALTIME TOAST TRANSITION PIPELINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initFormValidationEngine();
});

function initFormValidationEngine() {
    const form = document.getElementById('contactForm');
    if(!form) return;

    const fields = [
        { id: 'usrName', errId: 'errName', validator: val => val.trim().length >= 2 },
        { id: 'usrEmail', errId: 'errEmail', validator: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
        { id: 'usrPhone', errId: 'errPhone', validator: val => /^\d{7,15}$/.test(val.replace(/[\s\-]/g, '')) },
        { id: 'usrMsg', errId: 'errMsg', validator: val => val.trim().length >= 10 }
    ];

    fields.forEach(fieldConfig => {
        const inputElement = document.getElementById(fieldConfig.id);
        if(!inputElement) return;

        // Binds evaluation actions on dynamic interaction execution tracking events
        ['input', 'blur'].forEach(evtName => {
            inputElement.addEventListener(evtName, () => {
                validateFieldNode(inputElement, fieldConfig);
            });
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        fields.forEach(f => {
            const el = document.getElementById(f.id);
            if(!validateFieldNode(el, f)) isFormValid = false;
        });

        if(isFormValid) {
            triggerSuccessToastNotification();
            form.reset();
            fields.forEach(f => {
                const el = document.getElementById(f.id);
                el.classList.remove('valid');
            });
        }
    });
}

function validateFieldNode(element, config) {
    const isValid = config.validator(element.value);
    const errorDisplay = document.getElementById(config.errId);

    if(!isValid) {
        element.classList.add('invalid');
        element.classList.remove('valid');
        if(errorDisplay) errorDisplay.style.display = 'block';
        return false;
    } else {
        element.classList.remove('invalid');
        element.classList.add('valid');
        if(errorDisplay) errorDisplay.style.display = 'none';
        return true;
    }
}

function triggerSuccessToastNotification() {
    const toast = document.getElementById('successToast');
    if(!toast) return;

    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}