<template>
  <section class="perkenalan-diri d-flex align-items-center">
    <div class="container fade-section" :class="{ show: isVisible }" ref="perkenalan">
      <div class="row align-items-center">
        <!-- FOTO PROFIL -->
        <div class="col-md-4 text-center mb-4 mb-md-0">
          <img
            src="../assets/images/fotobio.jpg"
            alt="foto-profile"
            class="profile-pic img-fluid rounded-circle shadow"
          />
        </div>

        <!-- TEKS PERKENALAN -->
        <div class="col-md-8 text-md-start text-center">
          <h1 class="halo fw-bold text-danger">Hi, I'm Nadar</h1>
          <p class="kenalan mt-3">
            I'm a college student at University of Muhammadiyah Malang
            Informatics Major
          </p>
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

    observer.observe(this.$refs.perkenalan)
  }
}
</script>

<style scoped>
.perkenalan-diri {
  background-image: url('../assets/images/bckg.JPG');
  background-size: cover;
  background-position: center;
  min-height: 100vh;
}

/* Foto profil */
.profile-pic {
  width: 300px;
  height: 350px;
  border-radius: 20%;
  border: 4px solid white;
}

.container h1.halo {
  font-family: 'Trebuchet MS', sans-serif;
  font-size: 48px;
}

.container p.kenalan {
  font-family: 'Trebuchet MS', sans-serif;
  color: rgb(207, 214, 204);
  font-size: 22px;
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
