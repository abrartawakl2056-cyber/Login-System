var email = document.querySelector('#emailInput');
var password = document.querySelector('#passwordInput');
var names = document.querySelector('.account a');
var nameInputs = document.querySelector('#nameInput');
var nameInput = document.querySelector('.account .s-in');
var convert = document.querySelector('.account .s-up');
var signBtn = document.querySelector('.sign-up');
var logBtn = document.querySelector('.login');

names.addEventListener('click', function () {
  nameInputs.classList.remove('d-none');
  nameInput.classList.remove('d-none');
  convert.classList.add('d-none');
  signBtn.classList.remove('d-none');
  logBtn.classList.add('d-none');
});

nameInput.addEventListener('click', hideData);

function hideData() {
  nameInputs.classList.add('d-none');
  nameInput.classList.add('d-none');
  convert.classList.remove('d-none');
  signBtn.classList.add('d-none');
  logBtn.classList.remove('d-none');
}

function showMessage(msg, color = 'green') {
  let msgBox = document.querySelector('.text-success');
  msgBox.textContent = msg;
  msgBox.style.color = color;
  msgBox.classList.remove('d-none');

 
  setTimeout(() => {
    msgBox.classList.add('d-none');
  }, 3000);
}

function hideMessage() {
  document.querySelector('.text-success').classList.add('d-none');
}

var dataList = JSON.parse(localStorage.getItem('users')) || [];


signBtn.addEventListener('click', function () {
  var data = {
    name: nameInputs.value,
    email: email.value,
    password: password.value
  };


  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showMessage('Please Enter correct Email','green');
    return; 
  }


  var exists = dataList.some(function(user) {
    return user.email === data.email;
  });
  
  if (exists) {
    showMessage('This Account Already Exist', 'green');
    return;
  }

 
  dataList.push(data);
  console.log(dataList);
  localStorage.setItem('users', JSON.stringify(dataList));
  console.log('User saved:', data);
  showMessage('Sucess', 'green');
});


logBtn.addEventListener('click', function () {
  var data = {
    email: email.value,
    password: password.value
  };

  var found = false;
  for (var i = 0; i < dataList.length; i++) {
    if (data.email === dataList[i].email && data.password === dataList[i].password) {
      console.log('Hello ' + dataList[i].name);
      localStorage.setItem('userName', dataList[i].name);
      window.location.href = "login.html";
      found = true;
      break;
    }
  }

  if (!found) {
    showMessage('Email or Password is incorrect', 'green');
  }
});
