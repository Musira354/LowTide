// tests/unit/Footer.spec.js
import { mount } from "@vue/test-utils";
import Footer from "@/components/TheFooter.vue";

const wrapper = mount(Footer);

describe("Footer.vue", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(Footer);
  });

  it("renders the component", () => {
    expect(wrapper.exists()).toBe(true);
  });
});

// it("contains a <footer> element", () => {
//   const wrapper = mount(Footer);
//   expect(wrapper.find("footer").exists()).toBe(true);
// });

// it("shows copyright text", () => {

//   const wrapper = mount(Footer);
//   expect(wrapper.text()).toContain("© 2025");
// });
