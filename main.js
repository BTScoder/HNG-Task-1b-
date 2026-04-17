const timeElement = document.getElementById("user-time");

if (timeElement) {
  const renderTime = () => {
    timeElement.textContent = String(Date.now());
  };

  renderTime();
  setInterval(renderTime, 1000);
}
