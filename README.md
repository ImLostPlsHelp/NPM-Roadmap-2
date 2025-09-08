# Second assignment for "External Packages" checkpoint

Install the (micromodal library)[https://micromodal.vercel.app/#introduction]. Create a button on the page clicking which should open a modal and let the user select a timezone from a dropdown. Once the user selects a timezone, the modal should close and the time on the page should be updated to show the time in the selected timezone. (Here is the sample design for the modal)[https://imgur.com/a/vFY6Sdl].

## Key Takeaways
1. Scope of JS Modules
We can't just use onclick="updateTime()' at the continue button because it is treated as an html element and can't select the function inside main.js. To circumvent that, we use 

```
  document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    document.querySelector('.modal__btn-primary').addEventListener('click', () => {
    updateTime();
    MicroModal.close('modal-1'); // Sekalian menutup modal setelah dipilih
    });

  });
```

2. Usage of modals, with it being divided the overlay and the container. The overlay is for the background and centering in general while the container is for the contents itself.

### How to use this project
1. Install the packages (Micromodal & Dayjs)
```
npm install
```

2. Run the project
```
npm run start-dev
```