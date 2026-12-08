let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

const typed = new Typed('.multiple-text',  {
    strings: ['Frontend Developer', 'Backend Developer', 'Web Designer',],
    typeSpeed: 80,
    backSpeed: 80,
    backDelay: 1200,
    loop: true,
 });
 
function toggleReadMore(button) {
    const servicesBox = button.closest(".services-box");
    const moreText = servicesBox.querySelector(".more-text");

    if (moreText.style.display === "none") {
        moreText.style.display = "inline";
        button.textContent = "Read Less";
    } else {
        moreText.style.display = "none";
        button.textContent = "Read More";
    }
}
const cvDownloadBtn = document.querySelector('.cv-actions .btn[download]');

if (cvDownloadBtn) {
  cvDownloadBtn.addEventListener('click', async (event) => {
    const fileUrl = cvDownloadBtn.getAttribute('href');
    const fileName = cvDownloadBtn.getAttribute('download') || 'CV.pdf';

    if (!fileUrl || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    const originalText = cvDownloadBtn.textContent;
    cvDownloadBtn.textContent = 'Preparing...';
    cvDownloadBtn.style.pointerEvents = 'none';

    try {
      const response = await fetch(fileUrl);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const tempLink = document.createElement('a');
      tempLink.href = blobUrl;
      tempLink.download = fileName;
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();

      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      cvDownloadBtn.textContent = 'Downloaded';
    } catch (error) {
      console.error('CV download failed:', error);
      cvDownloadBtn.textContent = 'Download failed';
    } finally {
      cvDownloadBtn.style.pointerEvents = '';
      setTimeout(() => {
        cvDownloadBtn.textContent = originalText;
      }, 2000);
    }
  });
}