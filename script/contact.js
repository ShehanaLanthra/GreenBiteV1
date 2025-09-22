const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', function(event) {
  event.preventDefault(); 
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (name && email && message) {
   
    toast.style.display = 'block';

    setTimeout(function() {
      toast.style.display = 'none';
    }, 3000);

    form.reset();
  } else {
    alert('Please fill out all fields.');
  }
});
