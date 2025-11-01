const headingEl = document.querySelector("h1")!; //type is HTMLHeadingElement, never null as we explicitly tell using `!` that this wont ever be null
const headingElUsingClass = document.querySelector(".heading")!; // when selected using class, the type is Element, not HTMLElement, so we can't use HTML methods like `style`. This happens as elements that are not HTMLElements(like SVGElement and MathMLElement) can also be selected using a class, hence now we need to typecast it using `as HTMLHeadingElement`
const headingElUsingClassCastedAsHTMLElement = document.querySelector(
  ".heading"
)! as HTMLHeadingElement;
console.log(headingEl.textContent);
// console.log(headingElUsingClass.style); gives error as not an HTMLElement
console.log(headingElUsingClassCastedAsHTMLElement.style); //works
