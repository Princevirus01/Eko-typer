import { Modal, Button } from "react-bootstrap";

export default function ResultsModal({ show, time, userInput, mistakes, onClose, stats, bestScore }) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Test Results</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p><b>WPM:</b> {stats.wpm}</p>
        <p><b>Accuracy:</b> {stats.accuracy}%</p>
        <p><b>Characters typed:</b> {userInput.length}</p>
        <p><b>Mistakes:</b> {mistakes}</p>
        <p><b>Best WPM:</b> {bestScore}</p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
