document.getElementById('techlabForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById('name').value,
    level: document.getElementById('level').value,
    speciality: document.getElementById('speciality').value,
    contact: document.getElementById('contact').value,
    why: document.getElementById('why').value,
    problem: document.getElementById('problem').value,
    comprendre: document.querySelector('input[name="comprendre"]:checked')?.value,
    apprentissage: document.querySelector('input[name="apprentissage"]:checked')?.value,
    engagement: document.querySelector('input[name="engagement"]:checked')?.value,
    goal: document.getElementById('goal').value
  };

  fetch("/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(res => {
    document.getElementById('message').innerText = res.message;
    document.getElementById('techlabForm').reset();
  })
  .catch(err => {
    document.getElementById('message').innerText = "Erreur : " + err;
  });
});
