<template>
  <section class="portfolio-container">
    <div class="photograph-porto">
      <h1>PHOTOGRAPHY</h1>
      <div class="img-grid">
        <img src="../assets/images/Photgraph/pht3.JPG" alt="photo-1" />
        <img src="../assets/images/Photgraph/pht6.JPG" alt="photo-2" />
        <img src="../assets/images/Photgraph/pht8.JPG" alt="photo-3" />
        <img src="../assets/images/Photgraph/pht10.jpg" alt="photo-4" />
        <img src="../assets/images/Photgraph/pht1.jpg" alt="photo-5" />
        <img src="../assets/images/Photgraph/pht2.jpg" alt="photo-6" />   
        <img src="../assets/images/Photgraph/pht12.jpg" alt="photo-7" />      
      </div>
    </div>

    <div class="photoshop-porto">
      <h1>PHOTOSHOP</h1>
      <div class="img-grid">
        <img src="../assets/images/Photoshop/UGF TAB PSTR.png" alt="psd-1" />
        <img src="../assets/images/Photoshop/UGF TDC Poster.png" alt="psd-2" />
        <img src="../assets/images/Photoshop/ReiwaUltras.png" alt="psd-3" />
        <img src="../assets/images/Photoshop/THE W.png" alt="psd-4" />
        <img src="../assets/images/Photoshop/w begins.png" alt="psd-5" />
      </div>
    </div>
    <div class="figma-design">
        <h1>UI/UX DESIGN</h1>
        <div class="design-grid">
          <iframe
            style="border: 1px solid rgba(0, 0, 0, 0.1);"
            width="800"
            height="450"
            src="https://embed.figma.com/design/4NX8DYw9aSKeoVqhYKnyaj/Les-Go-Privat?node-id=0-1&embed-host=share"
            allowfullscreen
          ></iframe>
          <iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/design/wGPUE9CBSwUlYubr1F356o/RPL-Export-vanilla?node-id=0-1&embed-host=share" allowfullscreen></iframe>
        </div>
    </div>
  </section>
</template>

<style scoped>
html, body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

.portfolio-container {
  background-color: aquamarine;
  padding: 60px 0;
}

.photograph-porto h1,
.photoshop-porto h1,
.figma-design h1 {
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 40px;
  font-weight: bold;
  color: #f6390e;
  text-align: center;
  margin-top: 10px;
  margin-bottom: 20px;
}

.photograph-porto
.photoshop-porto {
  margin-bottom: 50px;
}

.img-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}

.img-grid img {
  width: 280px;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  transition: transform 0.3s ease;
}

.img-grid img:hover {
  transform: scale(1.05);
}

.design-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}

.design-grid iframe {
  max-width: 100%;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.design-grid iframe:hover {
  transform: scale(1.05);
}

</style>
