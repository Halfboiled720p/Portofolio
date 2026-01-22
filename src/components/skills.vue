<template>
    <section class="isi-skills">
      <div class="fade-section" :class="{ show: isVisible }" ref="skills">
         <h1 class="skill-judul">SKILLS</h1>
    <div class="skill-type">
        <div class="skill1-container">
            <h1 class="skill1">Programming</h1>
            <p class="skill1-list">
                <span>Frontend Web Developer</span><br>
                <span>UI/UX Mobile and Web Design</span><br>
                <span>Python Programming</span><br>
                <span>Database Management</span>
            </p>
        </div>
        <div class="skill2-container">
            <h1 class="skill2">Editor</h1>
            <p class="skill2-list">
                <span>Photography</span><br>
                <span>Image Manipulation</span><br>
                <span>Video Editor</span>
            </p>
        </div>
        <div class="skill3-container">
            <h1 class="skill3">Tools</h1>
            <p class="skill3-list">
                <span>VScode</span><br>
                <span>Vue</span><br>
                <span>Figma</span><br>
                <span>Adobe Photoshop</span><br>
                <span>Canva</span><br>
                <span>CapCut</span><br>
                <span>Microsoft Office</span>
            </p>
        </div>
        <div class="skill4-container">
            <h1 class="skill4">Language</h1>
            <p class="skill4-list">
                <span>Indonesia</span><br>
                <span>English</span>
            </p>
        </div>
    </div>
    <div class="icon-wrapper">
        <i class="bi bi-camera cam"></i>
        <i class="bi bi-laptop laptop"></i>
        <i class="bi bi-keyboard keyboard"></i>
        <i class="bi bi-windows windows"></i>
        <i class="bi bi-mouse2-fill mouse"></i>
        <i class="bi bi-pc-display pc"></i>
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

    observer.observe(this.$refs.skills)
  }
}
</script>

<style scoped>
.isi-skills {
    z-index: 1;
    position: relative;
  padding: 50px 20px;
  background-color: #531c54;
  
}

.skill-judul {
  font-family: 'Trebuchet MS', sans-serif;
  font-size: 40px;
  font-weight: bold;
  color: #f6390e;
  text-align: center;
  margin-bottom: 50px;
}

.skill-type {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 30px;
  max-width: 1180px;
  margin: 0 auto;
  margin-bottom: 100px;
}

.skill1-container,
.skill2-container,
.skill3-container,
.skill4-container {
    z-index: 1;
  background-color: rgb(255, 185, 185);
  width: 30%;
  border-radius: 20px;
  padding: 5px 5px;
  box-sizing: border-box;
  transition: transform 0.3s ease;
}

.skill1,
.skill2,
.skill3,
.skill4 {
  font-family: 'Trebuchet MS', sans-serif;
  font-size: 28px;
  font-weight: bold;
  color: #de421f;
  text-align: center;
}

.skill1-list,
.skill2-list,
.skill3-list,
.skill4-list {
    font-family: 'Trebuchet MS', sans-serif;
  font-size: 20px;
  color: rgb(35, 35, 35);
  text-align: left;
  padding: 10px 15px;
}

.skill1-container:hover,
.skill2-container:hover,
.skill3-container:hover,
.skill4-container:hover {
  transform: scale(1.05);
}

.icon-wrapper {
position: absolute;
inset: 0;
pointer-events: none;
}

.icon-wrapper i {
    z-index: 0;
  position: absolute;
  font-size: 188px;
  color: rgb(252, 216, 216);
;
}

.cam {
  top: -90px;
  right: 300px;
  transform: rotate(-15deg);
}
.laptop {
  top: -100px;
  left: 330px;
    transform: rotate(5deg);
}

.windows {
  bottom: -60px;
  right: 48px;
}

.pc {
  bottom: -90px;
  left: 500px;  
    transform: rotate(5deg);

}

.keyboard {
  bottom: -200px;
  left: 200px;
    transform: rotate(-10deg);
}
.mouse {
  bottom: -180px;
  left: 800px;
    transform: rotate(15deg);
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
