"use client";
import React, { useEffect, useState, useRef } from "react";
import styles from "./header.module.scss";
import { Container, Row, Col, Navbar, Nav } from "react-bootstrap";
import Image from "next/image";
import logo from "../../assets/images/svg/tirzeeLogo.svg";
import { NavDropdown } from "react-bootstrap";
import { usePathname } from "next/navigation";

const Header = ({ data }) => {
  const pathname = usePathname();
  const hideRoutes = [];
  const [isMobile, setIsMobileView] = useState(false);
  

const hideMenu = hideRoutes.some(route =>
  pathname.startsWith(route)
);

  const locale = pathname.startsWith("/ur") ? "ur" : "en";
  const [expanded, setExpanded] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const headerRef = useRef(null);
  useEffect(() => {
    if (locale === "ur") {
      document.body.classList.add("urdu");
      document.body.classList.remove("eng");
    } else {
      document.body.classList.add("eng");
      document.body.classList.remove("urdu");
    }
  }, [locale]);

    useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 767);
    };

    // initial check + listen for resizes
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // useEffect(() => {
  //   if (!headerRef.current) return;
  //   // set body padding to header height so page content doesn't go under fixed header
  //   const updatePadding = () => {
  //     document.body.style.paddingTop = `${headerRef.current.offsetHeight}px`;
  //   };
  //   updatePadding();
  //   // keep padding updated if header resizes (responsive)
  //   const ro = new ResizeObserver(updatePadding);
  //   ro.observe(headerRef.current);
  //   return () => {
  //     ro.disconnect();
  //     document.body.style.paddingTop = "";
  //   };
  // }, []);
  
  return (
    <div className={styles.topBar} ref={headerRef}>
      <Navbar expanded={expanded} expand="lg" className="w-100 p-0 flex-wrap">
        {!hideMenu && (
          <Container fluid className={`${styles.medicationContainer} p-0`}>
            <Col xs={12} className="d-lg-none d-block">
              <div className={`${styles.topheaderLink} d-lg-none d-flex`}>
                <a
                  onClick={() => setExpanded(false)}
                  href="/prescribing-information"
                >
                  Prescribing Information
                </a>
                {/* <span className={styles.lineBar}>|</span> */}
                <a href="/patient-toolkit">Patient Tool Kit</a>
                <p
                  className={styles.uanNumber}
                  onClick={() => (window.location.href = "tel:+9221111455455")}
                  style={{ cursor: "pointer" }}
                >
                  Helpline: 021 111 455 455
                </p>
              </div>
            </Col>
          </Container>
        )}

        <div className={`${styles.mobileSpacing} w-100`}>
          <Container fluid className="w-100 justify-content-around pe-0">
            <Row
              className="w-100 align-items-center"
              style={{
                height: hideMenu ? (isMobile ? 70 : 100) : undefined,
              }}
            >
              <Col lg="3" xs={6} sm={6} md={4}>
                <Navbar.Brand
                  href="/"
                  className="fw-bold text-primary d-flex align-items-center"
                >
                  <div className={styles.logoContainer}>
                    <Image
                      src={logo}
                      alt="logo"
                      className={`${styles.logoImage} img-fluid`}
                    ></Image>
                  </div>
                </Navbar.Brand>
              </Col>
              {/* <Col xs={hideMenu ? 8 : 6} sm={6} md={7} className="d-lg-none d-block text-end pe-0">
                                <NavDropdown
                                    title={
                                        <>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                            >
                                                <path
                                                    d="M9.9987 17.9167C8.91328 17.9167 7.88898 17.7086 6.92578 17.2925C5.96259 16.8764 5.12259 16.3099 4.40578 15.5929C3.68884 14.8761 3.12231 14.0361 2.7062 13.0729C2.29009 12.1097 2.08203 11.0854 2.08203 10C2.08203 8.90598 2.29009 7.87952 2.7062 6.92063C3.12231 5.96175 3.68884 5.1239 4.40578 4.40709C5.12259 3.69015 5.96259 3.12362 6.92578 2.70751C7.88898 2.2914 8.91328 2.08334 9.9987 2.08334C11.0927 2.08334 12.1192 2.2914 13.0781 2.70751C14.037 3.12362 14.8748 3.69015 15.5916 4.40709C16.3086 5.1239 16.8751 5.96175 17.2912 6.92063C17.7073 7.87952 17.9154 8.90598 17.9154 10C17.9154 11.0854 17.7073 12.1097 17.2912 13.0729C16.8751 14.0361 16.3086 14.8761 15.5916 15.5929C14.8748 16.3099 14.037 16.8764 13.0781 17.2925C12.1192 17.7086 11.0927 17.9167 9.9987 17.9167ZM9.9987 16.649C10.424 16.0849 10.7819 15.5161 11.0724 14.9423C11.363 14.3686 11.5997 13.7414 11.7824 13.0608H8.21495C8.40842 13.7628 8.64779 14.4006 8.93307 14.9744C9.21821 15.5481 9.57342 16.1063 9.9987 16.649ZM8.38495 16.4198C8.0655 15.9615 7.77863 15.4404 7.52432 14.8567C7.27002 14.2728 7.07238 13.6742 6.93141 13.0608H4.10453C4.54467 13.9263 5.13495 14.6533 5.87536 15.2421C6.61578 15.8307 7.45231 16.2233 8.38495 16.4198ZM11.6124 16.4198C12.5451 16.2233 13.3816 15.8307 14.122 15.2421C14.8624 14.6533 15.4527 13.9263 15.8929 13.0608H13.066C12.8982 13.6795 12.6872 14.2807 12.4329 14.8646C12.1787 15.4485 11.9052 15.9669 11.6124 16.4198ZM3.58036 11.8108H6.67828C6.62592 11.5011 6.58793 11.1974 6.56432 10.8998C6.54085 10.6023 6.52911 10.3024 6.52911 10C6.52911 9.69765 6.54085 9.39772 6.56432 9.10022C6.58793 8.80258 6.62592 8.4989 6.67828 8.18918H3.58036C3.50023 8.47223 3.43884 8.76654 3.3962 9.07209C3.35342 9.37765 3.33203 9.68695 3.33203 10C3.33203 10.3131 3.35342 10.6224 3.3962 10.9279C3.43884 11.2335 3.50023 11.5278 3.58036 11.8108ZM7.92807 11.8108H12.0693C12.1215 11.5011 12.1595 11.2001 12.1831 10.9079C12.2065 10.6157 12.2183 10.3131 12.2183 10C12.2183 9.68695 12.2065 9.38432 12.1831 9.09209C12.1595 8.79987 12.1215 8.4989 12.0693 8.18918H7.92807C7.87585 8.4989 7.83793 8.79987 7.81432 9.09209C7.79085 9.38432 7.77911 9.68695 7.77911 10C7.77911 10.3131 7.79085 10.6157 7.81432 10.9079C7.83793 11.2001 7.87585 11.5011 7.92807 11.8108ZM13.3191 11.8108H16.417C16.4972 11.5278 16.5586 11.2335 16.6012 10.9279C16.644 10.6224 16.6654 10.3131 16.6654 10C16.6654 9.68695 16.644 9.37765 16.6012 9.07209C16.5586 8.76654 16.4972 8.47223 16.417 8.18918H13.3191C13.3715 8.4989 13.4095 8.80258 13.4331 9.10022C13.4565 9.39772 13.4683 9.69765 13.4683 10C13.4683 10.3024 13.4565 10.6023 13.4331 10.8998C13.4095 11.1974 13.3715 11.5011 13.3191 11.8108ZM13.066 6.93918H15.8929C15.4474 6.06307 14.8612 5.33598 14.1341 4.75793C13.407 4.18001 12.5665 3.78473 11.6124 3.57209C11.9319 4.05709 12.2161 4.58758 12.4649 5.16355C12.714 5.73938 12.9143 6.33126 13.066 6.93918ZM8.21495 6.93918H11.7824C11.589 6.24251 11.3456 5.60064 11.0524 5.01355C10.7591 4.42647 10.4079 3.8723 9.9987 3.35105C9.58953 3.8723 9.23828 4.42647 8.94495 5.01355C8.65175 5.60064 8.40842 6.24251 8.21495 6.93918ZM4.10453 6.93918H6.93141C7.08307 6.33126 7.28342 5.73938 7.53245 5.16355C7.78134 4.58758 8.0655 4.05709 8.38495 3.57209C7.4255 3.78473 6.58363 4.1814 5.85932 4.76209C5.13488 5.34265 4.54995 6.06834 4.10453 6.93918Z"
                                                    fill="white"
                                                />
                                            </svg>
                                            <span className={locale == "ur" ? "urduText" : "enText"}>{locale == "ur" ? "اردو" : "English"}{" "}</span>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                            >
                                                <path
                                                    d="M10.0005 12.5448L5.28906 7.8333L6.16719 6.95517L10.0005 10.7885L13.8339 6.95517L14.712 7.8333L10.0005 12.5448Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </>
                                    }
                                    id="consumers-dropdown"
                                    className={`${styles.language} ${styles.afterBox} dropdownTopBar`}
                                >
                                    <NavDropdown.Item onClick={() => setExpanded(false)} href="/en" className={styles.weight}>
                                        <span>English</span>
                                    </NavDropdown.Item>
                                    <NavDropdown.Item onClick={() => setExpanded(false)} href="/ur" className={styles.weight}>
                                        {" "}
                                        <span>Urdu</span>
                                    </NavDropdown.Item>
                                </NavDropdown>
                            </Col> */}

              {isMobile && hideMenu ? (
                ""
              ) : (
                <Col
                  lg="9"
                  xs={6}
                  sm={6}
                  md={8}
                  className={`text-end mobileClassMenu`}
                >
                  <Navbar.Toggle
                    aria-controls="basic-navbar-nav"
                    onClick={() => setExpanded(expanded ? false : "expanded")}
                  />
                  <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                      <div>
                        {isMobile
                          ? null
                          : !hideMenu && (
                              <div
                                className={`${styles.topheaderLink} topheaderLinkNeww`}
                              >
                                <a
                                  onClick={() => setExpanded(false)}
                                  href="/prescribing-information"
                                >
                                  Prescribing Information
                                </a>
                                {/* <span className={styles.lineBar}>|</span> */}
                                <a
                                  onClick={() => setExpanded(false)}
                                  href="/patient-toolkit"
                                >
                                  Patient Tool Kit
                                </a>
                                <p
                                  className={styles.uanNumber}
                                  onClick={() =>
                                    (window.location.href =
                                      "tel:+9221111455455")
                                  }
                                  style={{ cursor: "pointer" }}
                                >
                                  Helpline: 021 111 455 455
                                </p>
                                {/* |
                                                    <NavDropdown
                                                        title={
                                                            <>
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    width="20"
                                                                    height="20"
                                                                    viewBox="0 0 20 20"
                                                                    fill="none"
                                                                >
                                                                    <path
                                                                        d="M9.9987 17.9167C8.91328 17.9167 7.88898 17.7086 6.92578 17.2925C5.96259 16.8764 5.12259 16.3099 4.40578 15.5929C3.68884 14.8761 3.12231 14.0361 2.7062 13.0729C2.29009 12.1097 2.08203 11.0854 2.08203 10C2.08203 8.90598 2.29009 7.87952 2.7062 6.92063C3.12231 5.96175 3.68884 5.1239 4.40578 4.40709C5.12259 3.69015 5.96259 3.12362 6.92578 2.70751C7.88898 2.2914 8.91328 2.08334 9.9987 2.08334C11.0927 2.08334 12.1192 2.2914 13.0781 2.70751C14.037 3.12362 14.8748 3.69015 15.5916 4.40709C16.3086 5.1239 16.8751 5.96175 17.2912 6.92063C17.7073 7.87952 17.9154 8.90598 17.9154 10C17.9154 11.0854 17.7073 12.1097 17.2912 13.0729C16.8751 14.0361 16.3086 14.8761 15.5916 15.5929C14.8748 16.3099 14.037 16.8764 13.0781 17.2925C12.1192 17.7086 11.0927 17.9167 9.9987 17.9167ZM9.9987 16.649C10.424 16.0849 10.7819 15.5161 11.0724 14.9423C11.363 14.3686 11.5997 13.7414 11.7824 13.0608H8.21495C8.40842 13.7628 8.64779 14.4006 8.93307 14.9744C9.21821 15.5481 9.57342 16.1063 9.9987 16.649ZM8.38495 16.4198C8.0655 15.9615 7.77863 15.4404 7.52432 14.8567C7.27002 14.2728 7.07238 13.6742 6.93141 13.0608H4.10453C4.54467 13.9263 5.13495 14.6533 5.87536 15.2421C6.61578 15.8307 7.45231 16.2233 8.38495 16.4198ZM11.6124 16.4198C12.5451 16.2233 13.3816 15.8307 14.122 15.2421C14.8624 14.6533 15.4527 13.9263 15.8929 13.0608H13.066C12.8982 13.6795 12.6872 14.2807 12.4329 14.8646C12.1787 15.4485 11.9052 15.9669 11.6124 16.4198ZM3.58036 11.8108H6.67828C6.62592 11.5011 6.58793 11.1974 6.56432 10.8998C6.54085 10.6023 6.52911 10.3024 6.52911 10C6.52911 9.69765 6.54085 9.39772 6.56432 9.10022C6.58793 8.80258 6.62592 8.4989 6.67828 8.18918H3.58036C3.50023 8.47223 3.43884 8.76654 3.3962 9.07209C3.35342 9.37765 3.33203 9.68695 3.33203 10C3.33203 10.3131 3.35342 10.6224 3.3962 10.9279C3.43884 11.2335 3.50023 11.5278 3.58036 11.8108ZM7.92807 11.8108H12.0693C12.1215 11.5011 12.1595 11.2001 12.1831 10.9079C12.2065 10.6157 12.2183 10.3131 12.2183 10C12.2183 9.68695 12.2065 9.38432 12.1831 9.09209C12.1595 8.79987 12.1215 8.4989 12.0693 8.18918H7.92807C7.87585 8.4989 7.83793 8.79987 7.81432 9.09209C7.79085 9.38432 7.77911 9.68695 7.77911 10C7.77911 10.3131 7.79085 10.6157 7.81432 10.9079C7.83793 11.2001 7.87585 11.5011 7.92807 11.8108ZM13.3191 11.8108H16.417C16.4972 11.5278 16.5586 11.2335 16.6012 10.9279C16.644 10.6224 16.6654 10.3131 16.6654 10C16.6654 9.68695 16.644 9.37765 16.6012 9.07209C16.5586 8.76654 16.4972 8.47223 16.417 8.18918H13.3191C13.3715 8.4989 13.4095 8.80258 13.4331 9.10022C13.4565 9.39772 13.4683 9.69765 13.4683 10C13.4683 10.3024 13.4565 10.6023 13.4331 10.8998C13.4095 11.1974 13.3715 11.5011 13.3191 11.8108ZM13.066 6.93918H15.8929C15.4474 6.06307 14.8612 5.33598 14.1341 4.75793C13.407 4.18001 12.5665 3.78473 11.6124 3.57209C11.9319 4.05709 12.2161 4.58758 12.4649 5.16355C12.714 5.73938 12.9143 6.33126 13.066 6.93918ZM8.21495 6.93918H11.7824C11.589 6.24251 11.3456 5.60064 11.0524 5.01355C10.7591 4.42647 10.4079 3.8723 9.9987 3.35105C9.58953 3.8723 9.23828 4.42647 8.94495 5.01355C8.65175 5.60064 8.40842 6.24251 8.21495 6.93918ZM4.10453 6.93918H6.93141C7.08307 6.33126 7.28342 5.73938 7.53245 5.16355C7.78134 4.58758 8.0655 4.05709 8.38495 3.57209C7.4255 3.78473 6.58363 4.1814 5.85932 4.76209C5.13488 5.34265 4.54995 6.06834 4.10453 6.93918Z"
                                                                        fill="white"
                                                                    />
                                                                </svg>
                                                                <span className={locale == "ur" ? "urduText" : "enText"}>{locale == "ur" ? "اردو" : "English"}{" "}</span>
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    width="20"
                                                                    height="20"
                                                                    viewBox="0 0 20 20"
                                                                    fill="none"
                                                                >
                                                                    <path
                                                                        d="M10.0005 12.5448L5.28906 7.8333L6.16719 6.95517L10.0005 10.7885L13.8339 6.95517L14.712 7.8333L10.0005 12.5448Z"
                                                                        fill="white"
                                                                    />
                                                                </svg>
                                                            </>
                                                        }
                                                        id="consumers-dropdown"
                                                        className={`${styles.language} ${styles.afterBox} dropdownTopBar d-none d-md-flex`}
                                                    >
                                                        <NavDropdown.Item onClick={() => setExpanded(false)} href={typeof window !== "undefined" &&
                                                            window.location.hostname === "getzpharmadigital.com"
                                                            ? "/sem-p/en"
                                                            : "/en"} className={styles.weight}>
                                                            <span>English</span>
                                                        </NavDropdown.Item>
                                                        <NavDropdown.Item onClick={() => setExpanded(false)} href={typeof window !== "undefined" &&
                                                            window.location.hostname === "getzpharmadigital.com"
                                                            ? "/sem-p/ur"
                                                            : "/ur"} className={styles.weight}>
                                                            {" "}
                                                            <span>Urdu</span>
                                                        </NavDropdown.Item>
                                                    </NavDropdown> */}
                              </div>
                            )}
                        <div className={styles.bottomheaderLink}>
                          {hideMenu ? (
                            ""
                          ) : (
                            <>
                              <Nav.Link
                                onClick={() => setExpanded(false)}
                                href={`/${locale}`}
                                className={
                                  pathname === `/${locale}` || pathname === "/"
                                    ? styles.active
                                    : ""
                                }
                              >
                                About Tirzee
                              </Nav.Link>

                              <Nav.Link
                                onClick={() => setExpanded(false)}
                                href={`/mechanism/${locale}`}
                                className={
                                  pathname === `/mechanism/${locale}`
                                    ? styles.active
                                    : ""
                                }
                              >
                                Mechanism of Action
                              </Nav.Link>

                              <Nav.Link
                                onClick={() => setExpanded(false)}
                                href={`/proven-result/${locale}`}
                                className={
                                  pathname === `/proven-result/${locale}`
                                    ? styles.active
                                    : ""
                                }
                              >
                                Proven Results
                              </Nav.Link>

                              <Nav.Link
                                onClick={() => setExpanded(false)}
                                href={`/research-studies/${locale}`}
                                className={
                                  pathname === `/research-studies/${locale}`
                                    ? styles.active
                                    : ""
                                }
                              >
                                Research Studies
                              </Nav.Link>

                              <Nav.Link
                                onClick={() => setExpanded(false)}
                                href={`/video-library/${locale}`}
                                className={
                                  pathname === `/video-library/${locale}`
                                    ? styles.active
                                    : ""
                                }
                              >
                                Video Library
                              </Nav.Link>
                              {/* <Nav.Link
                                onClick={() => setExpanded(false)}
                                href={`/blog/${locale}`}
                                className={pathname === `/blog/${locale}` ? styles.active : ""}
                              >
                                Blog
                              </Nav.Link> */}
                            </>
                          )}
                        </div>
                      </div>
                    </Nav>
                  </Navbar.Collapse>
                </Col>
              )}
            </Row>
          </Container>
        </div>
      </Navbar>
    </div>
  );
};

export default Header;
