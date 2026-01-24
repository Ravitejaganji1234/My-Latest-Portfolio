// Smooth scroll for navbar buttons
document.querySelectorAll('.nav-links button').forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-target');
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// CV Download button handler - open in new tab
document.getElementById('downloadCvBtn').addEventListener('click', () => {
  const url = 'Raviteja_Cloud_DevOps_2YOE_Resume.pdf';
  window.open(url, '_blank');
});
