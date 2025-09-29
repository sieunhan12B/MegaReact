import { Container } from 'react-bootstrap';
import ViewModel from './ViewModel';
import { modelsData } from './data';
const ModelsList = () => {
  return <section id="team" className="team">
      <Container>
        <div className="speaker text-center row">

          {modelsData.map((model, idx) => <ViewModel model={model} key={idx + model.name} />)}

        </div>
      </Container>
    </section>;
};
export default ModelsList;