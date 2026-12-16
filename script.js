// Week 12: Photo carousel

const photos = [
    "photo.png",
    "in school.png",
    "on work.png"
];

let currentPhoto = 0;

const profilePhoto = document.getElementById("profilePhoto");

profilePhoto.addEventListener("click", function() {
    currentPhoto++;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    profilePhoto.src = photos[currentPhoto];
});
