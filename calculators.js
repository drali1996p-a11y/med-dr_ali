(function () {
    function notify(msg) {
        if (typeof showToast === 'function') showToast(msg);
        else alert(msg);
    }

    function getLocalTodayISO() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function initCalculators() {
        if (document.getElementById('calculatorsModal')) return;

        // 1. إضافة بطاقة الحاسبات الطبية في الواجهة الرئيسية
        const quickGrid = document.querySelector('#view-home .grid');
        if (quickGrid) {
            quickGrid.insertAdjacentHTML('beforeend', `
                <div onclick="openCalculatorsModal()" class="sm:col-span-2 cursor-pointer bg-gradient-to-l from-emerald-700 to-teal-700 text-white rounded-2xl p-4 shadow-md hover:shadow-lg transition active:scale-[0.99] flex items-center justify-between gap-3">
                    <div class="space-y-1">
                        <span class="inline-block bg-white/20 text-[10px] font-bold px-2 py-0.5 rounded-full">أدوات سريرية متكاملة</span>
                        <h2 class="text-sm sm:text-base font-extrabold">الحاسبات الطبية الشاملة</h2>
                        <p class="text-[11px] text-emerald-100 leading-snug">حاسبة العمر • الجرعات (شراب / فيال / أمبول) • المغذيات الوريدية • السعرات الحرارية</p>
                    </div>
                    <div class="w-12 h-12 shrink-0 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20">
                        <i class="fa-solid fa-calculator text-2xl"></i>
                    </div>
                </div>
            `);
        }

        // 2. إضافة نافذة الحاسبات الطبية
        document.body.insertAdjacentHTML('beforeend', `
            <div id="calculatorsModal" onclick="if(event.target === this) closeCalculatorsModal()" class="fixed inset-0 z-50 hidden bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
                <div class="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden fade-in border dark:border-slate-800">
                    <div class="glass-header text-white px-5 py-4 flex items-center justify-between shrink-0">
                        <div class="flex items-center gap-2.5">
                            <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                                <i class="fa-solid fa-calculator text-lg"></i>
                            </div>
                            <div>
                                <h3 class="text-base font-extrabold">الحاسبات الطبية السريرية</h3>
                                <p class="text-[11px] text-teal-100">العمر • الجرعات والفيالات • المغذيات • السعرات</p>
                            </div>
                        </div>
                        <button onclick="closeCalculatorsModal()" aria-label="إغلاق" class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-2 bg-slate-100 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 shrink-0">
                        <button onclick="switchCalcTab('age')" id="tabBtn-age" class="calc-tab-btn px-2 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition bg-teal-700 text-white shadow-sm">
                            <i class="fa-solid fa-cake-candles"></i><span>حاسبة العمر</span>
                        </button>
                        <button onclick="switchCalcTab('dose')" id="tabBtn-dose" class="calc-tab-btn px-2 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800">
                            <i class="fa-solid fa-syringe"></i><span>الجرعات والفيال</span>
                        </button>
                        <button onclick="switchCalcTab('iv')" id="tabBtn-iv" class="calc-tab-btn px-2 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800">
                            <i class="fa-solid fa-droplet"></i><span>المغذيات (IV)</span>
                        </button>
                        <button onclick="switchCalcTab('cal')" id="tabBtn-cal" class="calc-tab-btn px-2 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800">
                            <i class="fa-solid fa-fire-flame-curved"></i><span>السعرات</span>
                        </button>
                    </div>

                    <div class="p-4 sm:p-5 overflow-y-auto space-y-4 text-slate-800 dark:text-slate-100">
                        <!-- 1. حاسبة العمر -->
                        <div id="calcPanel-age" class="calc-panel space-y-3.5">
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">تاريخ الميلاد</label>
                                    <input type="date" id="ageDob" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
                                </div>
                                <div>
                                    <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">تاريخ الحساب (افتراضياً اليوم)</label>
                                    <input type="date" id="ageTarget" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
                                </div>
                            </div>
                            <button onclick="calculateAge()" class="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-sm transition">احسب العمر الدقيق</button>
                            <div id="ageResult" class="hidden p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 space-y-3 fade-in"></div>
                        </div>

                        <!-- 2. حاسبة الجرعات -->
                        <div id="calcPanel-dose" class="calc-panel hidden space-y-3.5">
                            <div>
                                <label class="block text-xs font-bold mb-1.5 text-slate-600 dark:text-slate-300">تعبئة سريعة (أو أدخل يدوياً):</label>
                                <div class="flex flex-wrap gap-1.5">
                                    <button type="button" onclick="applyDosePreset('syrup125')" class="px-2.5 py-1 text-[11px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">شراب 125mg/5ml</button>
                                    <button type="button" onclick="applyDosePreset('syrup250')" class="px-2.5 py-1 text-[11px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">شراب 250mg/5ml</button>
                                    <button type="button" onclick="applyDosePreset('vial1g')" class="px-2.5 py-1 text-[11px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">فيال 1g في 10ml</button>
                                    <button type="button" onclick="applyDosePreset('vial500')" class="px-2.5 py-1 text-[11px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">فيال 500mg في 5ml</button>
                                    <button type="button" onclick="applyDosePreset('amp80')" class="px-2.5 py-1 text-[11px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">أمبول 80mg/2ml</button>
                                    <button type="button" onclick="applyDosePreset('amp4')" class="px-2.5 py-1 text-[11px] rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">أمبول 4mg/1ml</button>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div>
                                    <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">طريقة الحساب</label>
                                    <select id="doseMethod" onchange="toggleWeightField()" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold">
                                        <option value="per_kg_day">mg / kg / يوم (مقسمة)</option>
                                        <option value="per_kg_dose">mg / kg / جرعة واحدة</option>
                                        <option value="fixed">جرعة ثابتة (mg مباشرة)</option>
                                    </select>
                                </div>
                                <div id="doseWeightBox">
                                    <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">وزن المريض (kg)</label>
                                    <input type="number" step="0.1" id="doseWeight" placeholder="مثال: 15" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                                </div>
                                <div>
                                    <label id="doseReqLabel" class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">الجرعة المطلوبة (mg/kg/يوم)</label>
                                    <input type="number" step="0.01" id="doseRequired" placeholder="مثال: 50" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                                </div>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div id="doseFreqBox">
                                    <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">عدد المرات باليوم</label>
                                    <select id="doseFreq" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold">
                                        <option value="1">مرة واحدة (كل 24 ساعة)</option>
                                        <option value="2">مرتان (كل 12 ساعة)</option>
                                        <option value="3" selected>3 مرات (كل 8 ساعات)</option>
                                        <option value="4">4 مرات (كل 6 ساعات)</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">تركيز الدواء المتوفر (mg)</label>
                                    <input type="number" step="0.01" id="doseConcMg" placeholder="مثال: 250 أو 1000" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                                </div>
                                <div>
                                    <label class="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">في حجم سائل/مذيب (ml)</label>
                                    <input type="number" step="0.1" id="doseConcMl" placeholder="مثال: 5 أو 10" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                                </div>
                            </div>

                            <button onclick="calculateDosage()" class="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-sm transition">احسب الجرعة والحجم المطلوب (ml)</button>
                            <div id="doseResult" class="hidden p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 space-y-2 fade-in"></div>
                        </div>

                        <!-- 3. حاسبة المغذيات -->
                        <div id="calcPanel-iv" class="calc-panel hidden space-y-4">
                            <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 space-y-3">
                                <h4 class="font-extrabold text-sm text-teal-700 dark:text-teal-300 flex items-center gap-2">
                                    <i class="fa-solid fa-stopwatch"></i> حساب سرعة تنقيط المغذي (Drip Rate)
                                </h4>
                                <div class="flex flex-wrap gap-1.5">
                                    <button type="button" onclick="document.getElementById('ivVol').value=100" class="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">100 ml</button>
                                    <button type="button" onclick="document.getElementById('ivVol').value=250" class="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">250 ml</button>
                                    <button type="button" onclick="document.getElementById('ivVol').value=500" class="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">500 ml</button>
                                    <button type="button" onclick="document.getElementById('ivVol').value=1000" class="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">1000 ml</button>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div>
                                        <label class="block text-xs font-bold mb-1">حجم المغذي (ml)</label>
                                        <input type="number" id="ivVol" value="500" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold mb-1">المدة (بالساعات)</label>
                                        <input type="number" step="0.25" id="ivHours" value="4" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold mb-1">نوع جهاز الإعطاء</label>
                                        <select id="ivFactor" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold">
                                            <option value="20" selected>اعتيادي (20 نقطة/مل)</option>
                                            <option value="15">اعتيادي (15 نقطة/مل)</option>
                                            <option value="10">جهاز دم (10 نقاط/مل)</option>
                                            <option value="60">أطفال دقيق (60 نقطة/مل)</option>
                                        </select>
                                    </div>
                                </div>
                                <button onclick="calculateIVDrip()" class="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-sm transition">احسب سرعة التنقيط</button>
                                <div id="ivDripResult" class="hidden p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 fade-in"></div>
                            </div>

                            <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 space-y-3">
                                <h4 class="font-extrabold text-sm text-sky-700 dark:text-sky-300 flex items-center gap-2">
                                    <i class="fa-solid fa-scale-balanced"></i> الاحتياج اليومي للسوائل (Holliday-Segar)
                                </h4>
                                <div class="flex gap-2">
                                    <input type="number" step="0.5" id="ivMaintWeight" placeholder="أدخل الوزن بالكيلوغرام (kg)" class="flex-1 p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm">
                                    <button onclick="calculateIVMaintenance()" class="px-5 py-2.5 bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-xl text-sm transition">احسب</button>
                                </div>
                                <div id="ivMaintResult" class="hidden p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 fade-in"></div>
                            </div>
                        </div>

                        <!-- 4. حاسبة السعرات الحرارية -->
                        <div id="calcPanel-cal" class="calc-panel hidden space-y-3.5">
                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div>
                                    <label class="block text-xs font-bold mb-1">الجنس</label>
                                    <select id="calGender" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold">
                                        <option value="male">ذكر</option>
                                        <option value="female">أنثى</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold mb-1">العمر (سنة)</label>
                                    <input type="number" id="calAge" placeholder="28" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                                </div>
                                <div>
                                    <label class="block text-xs font-bold mb-1">الوزن (kg)</label>
                                    <input type="number" step="0.5" id="calWeight" placeholder="75" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                                </div>
                                <div>
                                    <label class="block text-xs font-bold mb-1">الطول (cm)</label>
                                    <input type="number" id="calHeight" placeholder="175" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm">
                                </div>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label class="block text-xs font-bold mb-1">مستوى النشاط البدني</label>
                                    <select id="calActivity" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold">
                                        <option value="1.2">خامل (مكتبي بدون رياضة)</option>
                                        <option value="1.375">نشاط خفيف (1-3 أيام أسبوعياً)</option>
                                        <option value="1.55" selected>نشاط متوسط (3-5 أيام أسبوعياً)</option>
                                        <option value="1.725">نشاط عالٍ (6-7 أيام أسبوعياً)</option>
                                        <option value="1.9">رياضي شاق / عمل بدني قوي</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold mb-1">الهدف</label>
                                    <select id="calGoal" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold">
                                        <option value="lose">إنقاص الوزن (-500 سعرة)</option>
                                        <option value="maintain" selected>تثبيت الوزن</option>
                                        <option value="gain">زيادة الوزن (+500 سعرة)</option>
                                    </select>
                                </div>
                            </div>
                            <button onclick="calculateCalories()" class="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-sm transition">احسب السعرات الحرارية والماكروز</button>
                            <div id="calResult" class="hidden p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 space-y-3 fade-in"></div>
                        </div>

                        <p class="text-[11px] text-slate-500 dark:text-slate-400 text-center pt-2 border-t border-slate-100 dark:border-slate-800">
                            <i class="fa-solid fa-circle-info ml-1"></i>
                            هذه الحاسبات للإرشاد المهني والتعليمي فقط؛ يُرجى دائماً التحقق من الجرعة القصوى المسموح بها سريرياً.
                        </p>
                    </div>
                </div>
            </div>
        `);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeCalculatorsModal();
        });
    }

    window.openCalculatorsModal = function () {
        initCalculators();
        const modal = document.getElementById('calculatorsModal');
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        const targetInput = document.getElementById('ageTarget');
        if (targetInput && !targetInput.value) targetInput.value = getLocalTodayISO();
    };

    window.closeCalculatorsModal = function () {
        const modal = document.getElementById('calculatorsModal');
        if (modal) modal.classList.add('hidden');
        document.body.style.overflow = '';
    };

    window.switchCalcTab = function (tab) {
        document.querySelectorAll('.calc-panel').forEach(p => p.classList.add('hidden'));
        document.getElementById(`calcPanel-${tab}`).classList.remove('hidden');
        document.querySelectorAll('.calc-tab-btn').forEach(btn => {
            btn.classList.remove('bg-teal-700', 'text-white', 'shadow-sm');
            btn.classList.add('text-slate-600', 'dark:text-slate-300');
        });
        const activeBtn = document.getElementById(`tabBtn-${tab}`);
        activeBtn.classList.add('bg-teal-700', 'text-white', 'shadow-sm');
        activeBtn.classList.remove('text-slate-600', 'dark:text-slate-300');
    };

    window.calculateAge = function () {
        const dobVal = document.getElementById('ageDob').value;
        const targetVal = document.getElementById('ageTarget').value || getLocalTodayISO();
        const resBox = document.getElementById('ageResult');
        if (!dobVal) return notify('يرجى إدخال تاريخ الميلاد');
        const dob = new Date(dobVal + 'T00:00:00');
        const target = new Date(targetVal + 'T00:00:00');
        if (dob > target) return notify('تاريخ الميلاد لا يمكن أن يكون بعد تاريخ الحساب');

        let years = target.getFullYear() - dob.getFullYear();
        let months = target.getMonth() - dob.getMonth();
        let days = target.getDate() - dob.getDate();
        if (days < 0) {
            months--;
            days += new Date(target.getFullYear(), target.getMonth(), 0).getDate();
        }
        if (months < 0) { years--; months += 12; }

        const totalDays = Math.floor((Date.UTC(target.getFullYear(), target.getMonth(), target.getDate()) - Date.UTC(dob.getFullYear(), dob.getMonth(), dob.getDate())) / 86400000);
        const totalWeeks = Math.floor(totalDays / 7);
        const totalMonths = years * 12 + months;

        let category = 'بالغ (Adult)';
        if (totalDays <= 28) category = 'حديث ولادة (Neonate)';
        else if (years < 1) category = 'رضيع (Infant)';
        else if (years < 12) category = 'طفل (Child)';
        else if (years < 18) category = 'مراهق (Adolescent)';
        else if (years >= 65) category = 'كبير سن (Elderly)';

        resBox.classList.remove('hidden');
        resBox.innerHTML = `
            <div class="text-center">
                <div class="text-xs text-slate-500 dark:text-slate-400">العمر الدقيق</div>
                <div class="text-lg sm:text-xl font-extrabold text-teal-800 dark:text-teal-300 mt-1">${years} سنة • ${months} شهر • ${days} يوم</div>
                <span class="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-700 text-white">${category}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 pt-2 border-t border-teal-200 dark:border-teal-800/60 text-center text-xs">
                <div><div class="font-extrabold text-base">${totalMonths.toLocaleString()}</div><div class="text-slate-500 dark:text-slate-400">إجمالي الأشهر</div></div>
                <div><div class="font-extrabold text-base">${totalWeeks.toLocaleString()}</div><div class="text-slate-500 dark:text-slate-400">إجمالي الأسابيع</div></div>
                <div><div class="font-extrabold text-base">${totalDays.toLocaleString()}</div><div class="text-slate-500 dark:text-slate-400">إجمالي الأيام</div></div>
            </div>
        `;
    };

    window.toggleWeightField = function () {
        const method = document.getElementById('doseMethod').value;
        const weightBox = document.getElementById('doseWeightBox');
        const freqBox = document.getElementById('doseFreqBox');
        const label = document.getElementById('doseReqLabel');
        if (method === 'fixed') {
            weightBox.classList.add('opacity-40', 'pointer-events-none');
            freqBox.classList.add('opacity-40', 'pointer-events-none');
            label.textContent = 'الجرعة المطلوبة للآن (mg)';
        } else if (method === 'per_kg_dose') {
            weightBox.classList.remove('opacity-40', 'pointer-events-none');
            freqBox.classList.add('opacity-40', 'pointer-events-none');
            label.textContent = 'الجرعة المطلوبة (mg/kg/جرعة)';
        } else {
            weightBox.classList.remove('opacity-40', 'pointer-events-none');
            freqBox.classList.remove('opacity-40', 'pointer-events-none');
            label.textContent = 'الجرعة المطلوبة (mg/kg/يوم)';
        }
    };

    window.applyDosePreset = function (type) {
        const mg = document.getElementById('doseConcMg');
        const ml = document.getElementById('doseConcMl');
        if (type === 'syrup125') { mg.value = 125; ml.value = 5; }
        else if (type === 'syrup250') { mg.value = 250; ml.value = 5; }
        else if (type === 'vial1g') { mg.value = 1000; ml.value = 10; }
        else if (type === 'vial500') { mg.value = 500; ml.value = 5; }
        else if (type === 'amp80') { mg.value = 80; ml.value = 2; }
        else if (type === 'amp4') { mg.value = 4; ml.value = 1; }
    };

    window.calculateDosage = function () {
        const method = document.getElementById('doseMethod').value;
        const weight = parseFloat(document.getElementById('doseWeight').value);
        const req = parseFloat(document.getElementById('doseRequired').value);
        const freq = parseInt(document.getElementById('doseFreq').value);
        const concMg = parseFloat(document.getElementById('doseConcMg').value);
        const concMl = parseFloat(document.getElementById('doseConcMl').value);
        const resBox = document.getElementById('doseResult');

        if (!(req > 0) || !(concMg > 0) || !(concMl > 0)) return notify('أدخل الجرعة والتركيز والحجم بأرقام صحيحة');
        if (method !== 'fixed' && !(weight > 0)) return notify('يرجى إدخال وزن المريض بالكيلوغرام');

        let singleDoseMg = 0, dailyDoseMg = 0;
        if (method === 'per_kg_day') { dailyDoseMg = weight * req; singleDoseMg = dailyDoseMg / freq; }
        else if (method === 'per_kg_dose') { singleDoseMg = weight * req; dailyDoseMg = singleDoseMg; }
        else { singleDoseMg = req; dailyDoseMg = req; }

        const concentrationPerMl = concMg / concMl;
        const volumeMl = singleDoseMg / concentrationPerMl;
        const teaspoons = volumeMl / 5;
        const insulinUnits = volumeMl * 100;

        resBox.classList.remove('hidden');
        resBox.innerHTML = `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">الحجم المطلوب سحبه / إعطاؤه بالجرعة الواحدة:</div>
                    <div class="text-2xl font-extrabold text-teal-800 dark:text-teal-300 mt-0.5">${volumeMl.toFixed(2)} ml <span class="text-sm font-semibold">(سم³ / cc)</span></div>
                </div>
                <div class="text-xs bg-white dark:bg-slate-900 px-3 py-2 rounded-xl border border-teal-200 dark:border-teal-800 space-y-0.5">
                    <div>الجرعة الواحدة: <strong>${singleDoseMg.toFixed(1)} mg</strong></div>
                    ${method === 'per_kg_day' ? `<div>الإجمالي اليومي: <strong>${dailyDoseMg.toFixed(1)} mg</strong> (${freq} مرات)</div>` : ''}
                    <div>تركيز المحلول: <strong>${concentrationPerMl.toFixed(1)} mg/ml</strong></div>
                </div>
            </div>
            <div class="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-teal-200 dark:border-teal-800/60 flex flex-wrap gap-4">
                <span><i class="fa-solid fa-spoon ml-1 text-teal-700 dark:text-teal-400"></i> يعادل تقريباً: <strong>${teaspoons.toFixed(2)} ملعقة صغيرة (5ml)</strong></span>
                ${volumeMl <= 1 ? `<span><i class="fa-solid fa-syringe ml-1 text-teal-700 dark:text-teal-400"></i> بسرنجة الأنسولين (U-100): <strong>${Math.round(insulinUnits)} وحدة</strong></span>` : ''}
            </div>
        `;
    };

    window.calculateIVDrip = function () {
        const vol = parseFloat(document.getElementById('ivVol').value);
        const hours = parseFloat(document.getElementById('ivHours').value);
        const factor = parseInt(document.getElementById('ivFactor').value);
        const resBox = document.getElementById('ivDripResult');
        if (!(vol > 0) || !(hours > 0)) return notify('أدخل الحجم والمدة الزمنية بشكل صحيح');

        const dropsPerMin = (vol * factor) / (hours * 60);
        const mlPerHour = vol / hours;
        const secPerDrop = dropsPerMin > 0 ? (60 / dropsPerMin) : 0;

        resBox.classList.remove('hidden');
        resBox.innerHTML = `
            <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900">
                    <div class="text-lg sm:text-xl font-extrabold text-teal-700 dark:text-teal-300">${Math.round(dropsPerMin)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400">نقطة / دقيقة</div>
                </div>
                <div class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900">
                    <div class="text-lg sm:text-xl font-extrabold text-sky-700 dark:text-sky-300">${mlPerHour.toFixed(1)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400">مل / ساعة</div>
                </div>
                <div class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900">
                    <div class="text-lg sm:text-xl font-extrabold text-amber-600 dark:text-amber-400">${secPerDrop.toFixed(1)} ث</div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400">ثانية لكل قطرة</div>
                </div>
            </div>
        `;
    };

    window.calculateIVMaintenance = function () {
        const w = parseFloat(document.getElementById('ivMaintWeight').value);
        const resBox = document.getElementById('ivMaintResult');
        if (!(w > 0)) return notify('يرجى إدخال الوزن بالكيلوغرام');
        let dailyMl = w <= 10 ? w * 100 : (w <= 20 ? 1000 + (w - 10) * 50 : 1500 + (w - 20) * 20);
        resBox.classList.remove('hidden');
        resBox.innerHTML = `
            <div class="flex flex-wrap justify-between items-center gap-2 text-xs sm:text-sm">
                <div>الاحتياج اليومي: <strong class="text-base sm:text-lg text-sky-800 dark:text-sky-300">${Math.round(dailyMl).toLocaleString()} ml/24h</strong></div>
                <div>المعدل بالساعة: <strong>${(dailyMl / 24).toFixed(1)} ml/hr</strong></div>
                <div class="text-xs text-slate-500 dark:text-slate-400">(يعادل تقريباً ${(dailyMl / 500).toFixed(1)} مغذي سعة 500ml)</div>
            </div>
        `;
    };

    window.calculateCalories = function () {
        const gender = document.getElementById('calGender').value;
        const age = parseFloat(document.getElementById('calAge').value);
        const weight = parseFloat(document.getElementById('calWeight').value);
        const height = parseFloat(document.getElementById('calHeight').value);
        const activity = parseFloat(document.getElementById('calActivity').value);
        const goal = document.getElementById('calGoal').value;
        const resBox = document.getElementById('calResult');
        if (!(age > 0) || !(weight > 0) || !(height > 0)) return notify('أدخل العمر والوزن والطول بشكل صحيح');

        const bmr = (10 * weight) + (6.25 * height) - (5 * age) + (gender === 'male' ? 5 : -161);
        const tdee = bmr * activity;
        let targetCal = goal === 'lose' ? Math.max(1200, tdee - 500) : (goal === 'gain' ? tdee + 500 : tdee);
        const bmi = weight / Math.pow(height / 100, 2);
        let bmiStatus = bmi < 18.5 ? 'نقص في الوزن' : (bmi < 25 ? 'وزن طبيعي' : (bmi < 30 ? 'زيادة في الوزن' : (bmi < 35 ? 'سمنة (درجة 1)' : 'سمنة مفرطة')));

        resBox.classList.remove('hidden');
        resBox.innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900">
                    <div class="text-xs text-slate-500 dark:text-slate-400">السعرات المستهدفة</div>
                    <div class="text-xl font-extrabold text-teal-700 dark:text-teal-300">${Math.round(targetCal).toLocaleString()}</div>
                    <div class="text-[11px] text-slate-400">سعرة / يوم</div>
                </div>
                <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900">
                    <div class="text-xs text-slate-500 dark:text-slate-400">الأيض (BMR) / الحفاظ</div>
                    <div class="text-base font-extrabold">${Math.round(bmr)} / ${Math.round(tdee)}</div>
                    <div class="text-[11px] text-slate-400">سعرة حرارية</div>
                </div>
                <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900">
                    <div class="text-xs text-slate-500 dark:text-slate-400">مؤشر الكتلة (BMI)</div>
                    <div class="text-base font-extrabold">${bmi.toFixed(1)}</div>
                    <div class="text-[11px] text-teal-700 dark:text-teal-400 font-bold">${bmiStatus}</div>
                </div>
            </div>
            <div class="grid grid-cols-3 gap-2 pt-2 border-t border-teal-200 dark:border-teal-800/60 text-center text-xs">
                <div><span class="font-extrabold text-sm text-sky-700 dark:text-sky-400">${Math.round((targetCal * 0.25) / 4)} جم</span><div class="text-slate-500 dark:text-slate-400">بروتين (25%)</div></div>
                <div><span class="font-extrabold text-sm text-amber-600 dark:text-amber-400">${Math.round((targetCal * 0.45) / 4)} جم</span><div class="text-slate-500 dark:text-slate-400">كربوهيدرات (45%)</div></div>
                <div><span class="font-extrabold text-sm text-rose-600 dark:text-rose-400">${Math.round((targetCal * 0.30) / 9)} جم</span><div class="text-slate-500 dark:text-slate-400">دهون صحية (30%)</div></div>
            </div>
        `;
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initCalculators);
    else initCalculators();
})();