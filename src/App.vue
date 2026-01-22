<script>
import Perkenalan from './components/perkenalan.vue';
import Biodata from './components/biodata.vue';
import Tentangdiri from './components/tentangdiri.vue';
import Skills from './components/skills.vue';
import Portofolio from './components/portofolio.vue';
import Navbar from './components/navbar.vue';
import Footbar from './components/footbar.vue';


export default {
    components: {
        Navbar,
        Perkenalan,
        Biodata,
        Tentangdiri,
        Skills,
        Portofolio,
        Footbar
    }
}
</script>

<template>
    <div class="home">
        <Perkenalan />
        <Biodata />
        <Tentangdiri />
        <Skills />
        <Portofolio />
        <Footbar />
    </div>
    

</template>

<style scoped>
    .home {
    width: 100%;
    overflow-x: hidden;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

</style>
