 var inputBox = document.querySelector('#inputBox');
        var saveBtn = document.querySelector('#submitBtn');
        var displayText = document.querySelector('#Text');

        saveBtn.addEventListener('click' , (e)=>{
            if (inputBox.value == "") {
            alert("PLEASE ENTER SOMETHING : ");
            displayText.style.display = "none";
            }
            displayText.style.display = "block";
            displayText.textContent = "You have Inputed : "+inputBox.value;
            localStorage.setItem('Input' , inputBox.value);
            inputBox.value = "";
        })