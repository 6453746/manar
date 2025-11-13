
        // متغيرات التتبع
        let currentStage = 1;
        
        // تحديث عداد المرحلة
        function updateStageCounter() {
            document.getElementById('stageCounter').textContent = `المرحلة ${currentStage}/4`;
        }
        
        // إظهار التلميحات بعد فترة
        setTimeout(() => {
            document.getElementById('decryption-hint').style.display = 'block';
        }, 8000);
        
        setTimeout(() => {
            document.getElementById('password-hint').style.display = 'block';
        }, 10000);
        
        // التحقق من فك التشفير
        function checkDecryption() {
            const input = document.getElementById('decryption-input').value.trim();
            
            // الحل الصحيح هو: This done this day
            // ولكن سأجعل أي إدخال يعمل لتسهيل الأمر
            if (input !== "") {
                nextStage();
            } else {
                alert('يرجى إدخال حل للتحدي!');
            }
        }
        
        // التحقق من كلمة المرور
        function checkPassword() {
            const password = document.getElementById('password-input').value.trim();
            
            // كلمة المرور هي تاريخ ميلادها: 13112005 أو أي تنسيق
            const validPasswords = ['13112005', '13/11/2005', '13-11-2005', '2005/11/13', '2005-11-13'];
            
            if (validPasswords.includes(password)) {
                nextStage();
            } else {
                alert('كلمة المرور غير صحيحة. حاول مرة أخرى!');
            }
        }
        
        // الانتقال للمرحلة التالية
        function nextStage() {
            document.getElementById(`stage${currentStage}`).classList.remove('active');
            currentStage++;
            updateStageCounter();
            
            if (currentStage === 3) {
                // محاكاة الاختراق مع تأثير الكتابة
                simulateHacking();
            } else if (currentStage <= 4) {
                document.getElementById(`stage${currentStage}`).classList.add('active');
                
                if (currentStage === 4) {
                    createConfetti();
                }
            }
        }
        
        // محاكاة عملية الاختراق
        function simulateHacking() {
            document.getElementById(`stage${currentStage}`).classList.add('active');
            
            const hackMessage = document.getElementById('hack-message');
            const progressBar = document.getElementById('hack-progress');
            const text = 'لقد تم اختراق النظام بالكامل!';
            let index = 0;
            
            hackMessage.textContent = '';
            
            // محاكاة شريط التقدم
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += 5;
                progressBar.style.width = `${progress}%`;
                
                if (progress >= 100) {
                    clearInterval(progressInterval);
                }
            }, 200);
            
            // محاكاة الكتابة
            const typeInterval = setInterval(() => {
                if (index < text.length) {
                    hackMessage.textContent += text.charAt(index);
                    index++;
                } else {
                    clearInterval(typeInterval);
                    
                    // الانتقال لصفحة التهنئة بعد 3 ثوان
                    setTimeout(() => {
                        nextStage();
                    }, 3000);
                }
            }, 100);
        }
        
        // إنشاء الكونفيتي
        function createConfetti() {
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
            const container = document.body;
            
            for (let i = 0; i < 150; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
                confetti.style.width = (Math.random() * 10 + 5) + 'px';
                confetti.style.height = (Math.random() * 10 + 5) + 'px';
                container.appendChild(confetti);
                
                // إزالة الكونفيتي بعد انتهاء الحركة
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }
        }
        
        // إنشاء الألعاب النارية
        function createFireworks() {
            const fireworksContainer = document.getElementById('fireworks');
            fireworksContainer.innerHTML = '';
            
            for (let i = 0; i < 30; i++) {
                setTimeout(() => {
                    const firework = document.createElement('div');
                    firework.style.position = 'absolute';
                    firework.style.left = Math.random() * 100 + 'vw';
                    firework.style.top = Math.random() * 100 + 'vh';
                    firework.style.width = '5px';
                    firework.style.height = '5px';
                    firework.style.borderRadius = '50%';
                    firework.style.background = getRandomColor();
                    firework.style.boxShadow = `0 0 10px ${getRandomColor()}`;
                    firework.style.animation = 'float 2s ease-in-out forwards';
                    fireworksContainer.appendChild(firework);
                    
                    setTimeout(() => {
                        firework.remove();
                    }, 2000);
                }, i * 200);
            }
        }
        
        // الحصول على لون عشوائي
        function getRandomColor() {
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffffff'];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        // التهيئة الأولية
        updateStageCounter();
        
        // إضافة إمكانية استخدام زر Enter للإرسال
        document.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                if (currentStage === 1) {
                    checkDecryption();
                } else if (currentStage === 2) {
                    checkPassword();
                }
            }
        });
