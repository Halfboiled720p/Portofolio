<template>
  <section
    class="biodata-section">
    <div class="biodata-container fade-section" :class="{ show: isVisible }" ref="biodata">
      <div class="col-md-8 text-md-start text-center bio-text">
        <h1 class="personal">PERSONAL INFORMATION</h1>
        <p class="isi-bio">
          <span>Name: Nadar Alimusa Ramadhani</span><br>
          <span>Birth Place: Jakarta, Indonesia</span><br>
          <span>Date of Birth: 17 October 2004</span><br>
          <span>Gender: Male</span><br>
          <span>Telephone: +6285883636306</span><br>
          <span>Email:
            <a href="mailto:nadarramadhani8@gmail.com">
              nadarramadhani8@gmail.com
            </a>
          </span>
        </p>
      </div>

      <img class="foto-bio" src="../assets/images/profile_image.jpg" alt="Foto bio">

      <div class="icon-wrapper">
        <i class="bi bi-emoji-smile-fill emoji"></i>
        <i class="bi bi-person-circle person"></i>
        <i class="bi bi-telephone-fill telp"></i>
        <i class="bi bi-envelope-fill envelope"></i>
        <i class="bi bi-stars stars"></i>
        <i class="bi bi-globe-asia-australia globe"></i>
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

    observer.observe(this.$refs.biodata)
  }
}
</script>


<style scoped>
.biodata-section {
    background-color: rgb(90, 139, 85);
    background-size: cover;
    background-position: center;
    min-height: 100vh;
    padding-top: 50px;
    padding-bottom: 50px;
    font-family: 'Trebuchet MS', sans-serif;
    color: white;
}

.personal {
    font-size: 40px;
    font-weight: bold;
    color: #f6390e;
    text-align: left;
    margin-left: 50px;
    margin-bottom: 20px;
}

.isi-bio {
    font-size: 20px;
    line-height: 1.8;
    text-align: left;
    margin-left: 50px;
}

.bio-text {
    width: 100%;
    margin-left: 50px;
}

.biodata-container {
    position: relative;
    z-index: 1;
    margin-top: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 20px;
    border-radius: 20px;
    width: 40%;
    margin-left: 130px;
    margin-bottom: 50px;
}

.foto-bio {
    z-index: 1;
    width: 320px;
    height: 320px;
    object-fit: cover;
    flex-shrink: 0;
    border-radius: 20px;
    align-items: flex-end;
    margin-left: 100px;
}

.icon-wrapper {
    position: absolute;
    inset: 0;
    position: absolute;
}

.icon-wrapper i {
    position: absolute;
    font-size: 150px;
    color: rgba(255, 255, 255, 0.7);
    transition: transform 0.3s ease;
}

.person {
    bottom: -140px;
    left: -60px;
    transform: rotate(-15deg);
}

.emoji {
    bottom: 90px;
    right: -60px;
    transform: rotate(30deg);
}

.telp {
    top: -110px;
    right: -600px;
    transform: rotate(-25deg);
}

.envelope {
    left: -100px;
    transform: rotate(25deg);
}

.stars {
    bottom: -40px;
    right: -630px;
    transform: rotate(10deg);
}

.globe{
    bottom: -120px;
    right: -150px;
}

/* fade default (sembunyi) */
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