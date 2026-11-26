// 1. Live Chat Simulator Logic
function simulateChat(question, answer) {
  const chatBox = document.getElementById("chat-box");

  // Append User Question
  chatBox.innerHTML += `
        <div class="flex items-start justify-end gap-3">
            <div class="bg-indigo-600 rounded-2xl rounded-tr-none p-3 text-sm text-white max-w-md shadow-md">
                ${question}
            </div>
        </div>
    `;
  chatBox.scrollTop = chatBox.scrollHeight;

  // Show typing indicator
  const typingId = "typing-" + Date.now();
  setTimeout(() => {
    chatBox.innerHTML += `
            <div id="${typingId}" class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">AI</div>
                <div class="bg-slate-800 rounded-2xl rounded-tl-none p-4 text-sm text-slate-400 animate-pulse">
                    PulseAI is thinking...
                </div>
            </div>
        `;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 300);

  // Replace typing indicator with AI Answer
  setTimeout(() => {
    const typingElement = document.getElementById(typingId);
    if (typingElement) {
      typingElement.innerHTML = `
                <div class="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">AI</div>
                <div class="bg-slate-800 border border-indigo-500/30 rounded-2xl rounded-tl-none p-4 text-sm text-slate-200 max-w-lg shadow-md">
                    ${answer}
                </div>
            `;
    }
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 1200);
}

// 2. ROI Calculator Logic
function updateROI(tickets) {
  document.getElementById("ticket-count").innerText =
    Number(tickets).toLocaleString();

  const humanCost = tickets * 4; // $4 per ticket
  const aiSavings = humanCost * 0.8; // Saves 80%
  const hoursSaved = Math.round((tickets * 5) / 60); // 5 mins per ticket

  document.getElementById("human-cost").innerText =
    "$" + humanCost.toLocaleString() + " /mo";
  document.getElementById("hours-saved").innerText =
    hoursSaved.toLocaleString() + " hrs";
  document.getElementById("total-savings").innerText =
    "$" + aiSavings.toLocaleString();
}

// 3. Interactive Pricing Toggle Logic (Monthly vs Annual)
let isAnnual = false;

function togglePricing() {
  isAnnual = !isAnnual;

  const toggleCircle = document.getElementById("toggle-circle");
  const starterPrice = document.getElementById("starter-price");
  const proPrice = document.getElementById("pro-price");
  const billingPeriods = document.querySelectorAll(".billing-period");

  if (isAnnual) {
    // Move toggle switch to the right
    toggleCircle.classList.add("translate-x-7");
    // Update to discounted annual prices
    starterPrice.innerText = "$39";
    proPrice.innerText = "$119";
    billingPeriods.forEach((el) => (el.innerText = "/mo (billed annually)"));
  } else {
    // Move toggle switch to the left
    toggleCircle.classList.remove("translate-x-7");
    // Update to standard monthly prices
    starterPrice.innerText = "$49";
    proPrice.innerText = "$149";
    billingPeriods.forEach((el) => (el.innerText = "/month"));
  }
}
// 4. Free Trial Popup Modal Logic (የምዝገባ ሳጥን መክፈቻ እና መዝጊያ)
function openModal() {
  const modal = document.getElementById("trial-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal() {
  const modal = document.getElementById("trial-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  // Reset form back to normal
  document.getElementById("signup-form").classList.remove("hidden");
  document.getElementById("success-message").classList.add("hidden");
}

function handleSignup(event) {
  event.preventDefault(); // ገጹ እንዳይታደስ (Refresh እንዳያደርግ) ይከላከላል
  document.getElementById("signup-form").classList.add("hidden");
  document.getElementById("success-message").classList.remove("hidden");
}
