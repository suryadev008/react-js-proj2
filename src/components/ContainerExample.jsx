import Container from 'react-bootstrap/Container';
import Slider from './Slider';
import NavbarComp from './NavbarComp'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function ContainerExample() {
  return (
    <Container fluid >
      <Row>
        <Col>
          <NavbarComp />
          <Slider />
        </Col>
      </Row>
    </Container>
  );
}

export default ContainerExample;