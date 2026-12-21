let uploadedPhotoBase64 = "";

document.getElementById("photoinput").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    uploadedPhotoBase64 = event.target.result;
    document.getElementById("avatarpreview").innerHTML = 
      `<img src="${uploadedPhotoBase64}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`;
  };
  reader.readAsDataURL(file);
});

document.querySelectorAll(".pill").forEach((button) => {
  button.addEventListener("click", () => {
    const fieldName = button.getAttribute("data-field");
    if (document.querySelector(`[data-dynamic-label="${fieldName}"]`)) return; // Prevent duplicates

    const wrapper = document.createElement("div");
    wrapper.className = "input-group dynamic-item";
    wrapper.innerHTML = `
      <label>${fieldName}</label>
      <input type="text" data-dynamic-label="${fieldName}" placeholder="Enter ${fieldName}">
    `;
    document.getElementById("dynamicFields").appendChild(wrapper);
  });
});

document.getElementById("personalform").addEventListener("submit", function (e) {
  e.preventDefault();

  
  const extraFields = {};
  document.querySelectorAll("#dynamicFields input").forEach((input) => {
    const label = input.getAttribute("data-dynamic-label");
    if (input.value.trim() !== "") {
      extraFields[label] = input.value.trim();
    }
  });

  const resumeData = {
    fullName: document.getElementById("FullName").value,
    description: document.getElementById("Description").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
    photo: uploadedPhotoBase64,
    extra: extraFields
  };

  
  localStorage.setItem("resumakeData", JSON.stringify(resumeData));

  localStorage.setItem("resumakeData", JSON.stringify(resumeData));

const personalInfo = {
    month: document.getElementById("month").value,
    day: document.getElementById("day").value,
    year: document.getElementById("year").value,
    gender: document.getElementById("gender").value,
    nationality: document.getElementById("nationality").value,
    civilStatus: document.getElementById("civil").value
};

localStorage.setItem("personalInfo", JSON.stringify(personalInfo));

  window.location.href ="result.html";
});


document.addEventListener("DOMContentLoaded", function () {

   
    const buttons = document.querySelectorAll(".scroll-btn");

    buttons.forEach(button => {
        button.addEventListener("click", function () {

            const field = this.dataset.field;
            const container = document.getElementById(field + "-container");

            if (container) {
                container.hidden = !container.hidden;
            }
        });
    });

   
    const daySelect = document.getElementById("day");

    for (let i = 1; i <= 31; i++) {
        daySelect.add(new Option(i, i));
    }

    
    const yearSelect = document.getElementById("year");

    const currentYear = new Date().getFullYear();

    for (let i = currentYear; i >= 1900; i--) {
        yearSelect.add(new Option(i, i));
    }

    
    const monthSelect = document.getElementById("month");

    function updateDays() {
        const month = monthSelect.selectedIndex;
        const year = Number(yearSelect.value);
        const selectedDay = Number(daySelect.value);

        const daysInMonth = month === 0
            ? 31
            : new Date(year || 2000, month, 0).getDate();

        daySelect.innerHTML = '<option value="">Day</option>';

        for (let i = 1; i <= daysInMonth; i++) {
            daySelect.add(new Option(i, i));
        }

        if (selectedDay && selectedDay <= daysInMonth) {
            daySelect.value = selectedDay;
        }
    }

    monthSelect.addEventListener("change", updateDays);
    yearSelect.addEventListener("change", updateDays);

    
    const countries = [
        "Filipino", "American", "British", "Canadian", 
    
    ];

    const nationalitySelect =
        document.getElementById("nationality");

    countries.sort().forEach(country => {
        nationalitySelect.add(new Option(country, country));
    });

});



