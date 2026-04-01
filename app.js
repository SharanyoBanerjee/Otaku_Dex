const box = document.querySelector(".cards");

fetch("https://api.jikan.moe/v4/anime")
  .then(res => {
    if (!res.ok) throw new Error("Network issues");
    return res.json();
  })
  .then(data => {
    box.innerHTML = ""; 
    
    const list = data.data;
    
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const card = document.createElement("div");
      card.className = "card";
      const img = document.createElement("img");
      img.src = item.images.jpg.large_image_url;
      img.alt = item.title;
      const h2 = document.createElement("h2");
      h2.style.fontSize = "1.1rem";
      h2.style.margin = "10px 0";
      h2.innerText = item.title;
      
      const p = document.createElement("p");
      p.style.fontSize = "0.8rem";
      p.style.color = "rgba(240,237,230,0.6)";
      
      let gs = "";
      for (let j = 0; j < item.genres.length; j++) {
        gs += item.genres[j].name + (j < item.genres.length - 1 ? ", " : "");
      }
      p.innerText = gs;

      card.appendChild(img);
      card.appendChild(h2);
      card.appendChild(p);
      box.appendChild(card);
    }
  })
  .catch(err => {
    console.error(err);
  });