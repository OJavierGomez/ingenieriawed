document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registroForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const paisSelect = document.getElementById('pais');
    const celularInput = document.getElementById('celular');

    // Definir patrones de validación por país
    const phonePatterns = {
        CO: { 
            pattern: /^\+57[0-9]{10}$/, 
            message: 'Ingrese un número celular colombiano válido (+57 seguido de 10 dígitos).', 
            placeholder: '+573123456789' 
        },
        MX: { 
            pattern: /^\+52[0-9]{10}$/, 
            message: 'Ingrese un número celular mexicano válido (+52 seguido de 10 dígitos).', 
            placeholder: '+523123456789' 
        },
        AR: { 
            pattern: /^\+54[0-9]{10}$/, 
            message: 'Ingrese un número celular argentino válido (+54 seguido de 10 dígitos).', 
            placeholder: '+543123456789' 
        },
        ES: { 
            pattern: /^\+34[0-9]{9}$/, 
            message: 'Ingrese un número celular español válido (+34 seguido de 9 dígitos).', 
            placeholder: '+34612345678' 
        }
    };

    // Actualizar el placeholder del celular cuando cambie el país
    paisSelect.addEventListener('change', () => {
        const pais = paisSelect.value;
        if (pais && phonePatterns[pais]) {
            celularInput.placeholder = phonePatterns[pais].placeholder;
        } else {
            celularInput.placeholder = 'Seleccione un país primero';
        }
        validateForm(); // Revalidar el formulario al cambiar el país
    });

    const fields = {
        nombre: {
            element: document.getElementById('nombre'),
            error: document.getElementById('nombreError'),
            validate: (value) => value.length >= 3 ? '' : 'El nombre debe tener al menos 3 caracteres.'
        },
        email: {
            element: document.getElementById('email'),
            error: document.getElementById('emailError'),
            validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Ingrese un correo electrónico válido.'
        },
        password: {
            element: document.getElementById('password'),
            error: document.getElementById('passwordError'),
            validate: (value) => {
                if (value.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
                if (!/[A-Z]/.test(value)) return 'La contraseña debe tener al menos una mayúscula.';
                if (!/[0-9]/.test(value)) return 'La contraseña debe tener al menos un número.';
                if (!/[!@#$%^&*]/.test(value)) return 'La contraseña debe tener al menos un carácter especial.';
                return '';
            }
        },
        confirmPassword: {
            element: document.getElementById('confirmPassword'),
            error: document.getElementById('confirmPasswordError'),
            validate: (value) => value === document.getElementById('password').value ? '' : 'Las contraseñas no coinciden.'
        },
        fechaNacimiento: {
            element: document.getElementById('fechaNacimiento'),
            error: document.getElementById('fechaNacimientoError'),
            validate: (value) => {
                const birthDate = new Date(value);
                const today = new Date();
                let age = today.getFullYear() - birthDate.getFullYear();
                const monthDiff = today.getMonth() - birthDate.getMonth();
                if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                    age--;
                }
                return age >= 18 ? '' : 'Debes tener al menos 18 años.';
            }
        },
        pais: {
            element: paisSelect,
            error: document.getElementById('paisError'),
            validate: (value) => value ? '' : 'Seleccione un país.'
        },
        celular: {
            element: celularInput,
            error: document.getElementById('celularError'),
            validate: (value) => {
                const pais = paisSelect.value;
                if (!pais) return 'Primero seleccione un país.';
                if (!value) return 'El número de celular es obligatorio.';
                const { pattern, message } = phonePatterns[pais] || { 
                    pattern: /.*/, 
                    message: 'Formato de número no soportado para este país.' 
                };
                return pattern.test(value) ? '' : message;
            }
        },
        telefono: {
            element: document.getElementById('telefono'),
            error: document.getElementById('telefonoError'),
            validate: (value) => {
                if (!value) return '';
                return /^[0-9]{10,}$/.test(value) ? '' : 'El número de teléfono debe tener al menos 10 dígitos.';
            }
        },
        terminos: {
            element: document.getElementById('terminos'),
            error: document.getElementById('terminosError'),
            validate: (value) => value ? '' : 'Debes aceptar los términos y condiciones.'
        }
    };

    const validateField = (field, value) => {
        const error = field.validate(value);
        field.error.textContent = error;
        field.element.classList.remove('valid', 'invalid');
        if (error) {
            field.element.classList.add('invalid');
        } else if (value || field.element.type === 'checkbox') {
            field.element.classList.add('valid');
        }
        return !error;
    };

    const validateForm = () => {
        let isValid = true;
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            const value = field.element.type === 'checkbox' ? field.element.checked : field.element.value;
            if (!validateField(field, value)) {
                isValid = false;
            }
        });
        submitBtn.disabled = !isValid;
    };

    Object.keys(fields).forEach(key => {
        fields[key].element.addEventListener('input', () => validateForm());
        if (fields[key].element.type === 'checkbox' || fields[key].element.type === 'select-one') {
            fields[key].element.addEventListener('change', () => validateForm());
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        validateForm();
        if (!submitBtn.disabled) {
            successMessage.style.display = 'block';
            form.reset();
            celularInput.placeholder = 'Seleccione un país primero';
            Object.keys(fields).forEach(key => {
                fields[key].element.classList.remove('valid', 'invalid');
                fields[key].error.textContent = '';
            });
            submitBtn.disabled = true;
        }
    });
});