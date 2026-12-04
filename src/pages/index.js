import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithImage from "../components/PopupWithImage.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";

const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional da Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorSelector: ".popup__error",
  errorVisibleClass: "popup__error_visible",
};

const nameInput = document.querySelector(".popup__input_type_name");
const descriptionInput = document.querySelector(
  ".popup__input_type_description",
);
const editProfileButton = document.querySelector(".profile__edit-button");
const editProfileForm = document.querySelector("#edit-profile-form");
const editProfileValidator = new FormValidator(
  validationConfig,
  editProfileForm,
);
const newCardButton = document.querySelector(".profile__add-button");
const newCardForm = document.querySelector("#new-card-form");
const newCardValidator = new FormValidator(validationConfig, newCardForm);
const cardTemplateSelector = "#card-template";
const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});
const imagePopup = new PopupWithImage("#image-popup");
const createCardElement = (data) =>
  new Card(data, cardTemplateSelector, (link, caption) =>
    imagePopup.open(link, caption),
  ).getCardElement();

const cardsSection = new Section(
  {
    items: initialCards,
    renderer: createCardElement,
  },
  ".cards__list",
);

const editPopup = new PopupWithForm(
  ({ name, description }) => {
    userInfo.setUserInfo({ name, job: description });
  },
  "#edit-popup",
);
const newCardPopup = new PopupWithForm(
  ({ "place-name": name, link }) => {
    cardsSection.addItem(createCardElement({ name, link }), true);
  },
  "#new-card-popup",
);

editProfileButton.addEventListener("click", () => {
  const { name, job } = userInfo.getUserInfo();
  nameInput.value = name;
  descriptionInput.value = job;
  editProfileValidator.updateSubmitButtonState();
  editPopup.open();
});
newCardButton.addEventListener("click", () => newCardPopup.open());

cardsSection.renderItems();
editPopup.setEventListeners();
newCardPopup.setEventListeners();
imagePopup.setEventListeners();
editProfileValidator.setEventListeners();
newCardValidator.setEventListeners();
