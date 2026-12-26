import { Container, Row, Col } from 'react-bootstrap';
import Particles from '../components/Particles';
import logo      from '../assets/logo.jpeg';
import '../styles/comingSoon.css';

export default function ComingSoon() {
  return (
    <div className="cs-page">
      <Particles />

      <Container fluid="md" className="cs-content">
        <Row className="justify-content-center text-center g-0">
          <Col xs={12} md={10} lg={8} xl={7}>

            {/* Logo */}
            <div className="mb-4">
              <img src={logo} alt="Myplay247 Logo" className="cs-logo" />
            </div>

            {/* Divider */}
            <hr className="cs-divider mx-auto mb-4" />

            {/* Heading */}
            <h1 className="cs-heading mb-3">
              Something <span>Big</span> Is<br />Coming Soon
            </h1>

            {/* Subtext */}
            <p className="cs-subtext mx-auto mb-4">
              We're working hard to bring you the ultimate sports gaming
              experience. Stay tuned — the wait will be worth it.
            </p>

            {/* Domain badge */}
            <div className="mb-5">
              <span className="cs-domain">
                <span className="cs-domain-dot" />
                myplay247.net
              </span>
            </div>

            {/* Footer */}
            <p className="cs-footer">
              © {new Date().getFullYear()} Myplay247 · All rights reserved
            </p>

          </Col>
        </Row>
      </Container>
    </div>
  );
}
