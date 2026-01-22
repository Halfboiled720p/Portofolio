<template>
    <section class="isi-tentangdiri">
        <div class="fade-section" :class="{ show: isVisible }" ref="tentangdiri">
            <h1 class="about">ABOUT</h1>
       <div class="tentangdiri">
        <div class="akademi-container">
            <h1 class="akademi-judul">Academy</h1>
            <p class="riwayat-akademi">
                <span>SMA Negeri 46 Jakarta 2019 - 2022</span><br />
                <span>Universitas Muhammadiyah Malang, Bachelor Degree - Technic Faculty, Informatics Major 2022 - now</span>
            </p>
        </div>
        <div class="pengalaman-container">
            <h1 class="pengalaman-judul">Experience</h1>
            <p class="isi-pengalaman">
                <span>Volunteer Photographer at Pangudi Luhur Cup 2018</span><br>
                <span>Interviewer at Hitung Cepat Litbang Kompas 2024</span><br>
                <span>Teacher Assistant at SD Muhammadiyah 9 Program Pengenalan AI 2025 </span>
            </p>
        </div>
        <div class="icon-wrapper">
            <i class="bi bi-mortarboard active"></i>
            <i class="bi bi-book book"></i>
            <i class="bi bi-pen pen"></i>
            <i class="bi bi-backpack2 backpack"></i>
            
        </div>
    </div>
        </div>
        
    </section>
        
</template>

<script>
export default {
  data() {
    return {
      isVisible: false
    }
  },
  mounted() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.isVisible = true
        }
      },
      {
        threshold: 0.3 // muncul saat 30% terlihat
      }
    )

    observer.observe(this.$refs.tentangdiri)
  }
}
</script>

<style scoped>
    .isi-tentangdiri {
        padding: 50px 20px;
        background-color: #382c7a;
    }

    .about {
        font-family: 'Trebuchet MS', sans-serif;
        font-size: 40px;
        font-weight: bold;
        color: #f6390e;
        text-align: center;
        margin-top: 25px;
        margin-bottom: 50px;
    }

    .tentangdiri {
        position: relative;
        display: flex;
        justify-content: space-between;
        gap: 50px;
        flex-wrap: wrap;
        width: 100%;
        max-width: 1000px;
        margin-top: 50px;
        margin: 0 auto;
        margin-bottom: 150px;
    }

    .akademi-container,
    .pengalaman-container {
        position: relative;
        z-index: 1;
        flex: 1;
        padding: 10px;
        border-radius: 20px;
        transition: transform 0.3s ease;
    }

    .akademi-judul,
    .pengalaman-judul {
        font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
        font-size: 28px;
        font-weight: bold;
        color: #d73b18;
        text-align: center;
    }

    .riwayat-akademi,
    .isi-pengalaman {
        font-family: 'Trebuchet MS', sans-serif;
        font-size: 20px;
        color: rgb(223, 223, 223);
        line-height: 1.8;
        text-align: left;
        padding: 20px;
    }

.icon-wrapper {
position: absolute;
inset: 0;
pointer-events: none;
}

.icon-wrapper i {
    z-index: 0;
  position: absolute;
  font-size: 150px;
  color: rgb(229, 194, 129);
;
}

.active {
  top: -170px;
  right: -100px;
  transform: rotate(-15deg);
}

.book {
  bottom: -150px;
  left: -120px;
    transform: rotate(15deg);
}

.pen {
  bottom: -150px;
  right: 10px;
    transform: rotate(30deg);
}

.backpack {
  top: -150px;
  left: -10px;
    transform: rotate(-15deg);
}
.fade-section {
  opacity: 0;
  transform: translateY(40px);
  transition: all 1s ease;
}

/* saat muncul */
.fade-section.show {
  opacity: 1;
  transform: translateY(0);
}
</style>