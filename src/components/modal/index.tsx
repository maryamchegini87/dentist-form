import {
  FC,
  HTMLAttributes,
  MouseEvent,
} from 'react';

import { CloseButtonIcon } from 'assets/SVG';
import classNames from 'classnames';

import styles from './styles.module.scss';

interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

const Modal: FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  className,
  ...rest
}) => {
  const handleClickOutside = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={handleClickOutside} {...rest}>
      <div className={classNames(styles.modal, className)}>
        <div className={styles.modalHeader}>
          <button className={styles.closeButton} onClick={onClose}>
            <img
              className={styles.closeIcon}
              src={CloseButtonIcon}
              alt="closeButton"
            />
          </button>
        </div>
        <div className={styles.modalContent}>{children}</div>
      </div>
    </div>
  );
};

export default Modal;

// Use Case :
//  const [isModalOpen, setIsModalOpen] = useState(false);
//  <div>
//       <button onClick={() => setIsModalOpen(true)}>Open Modal</button>
//       <Modal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         className=""
//       >
//         <div dir="ltr">
//           <h2>Modal Content</h2>
//           <p>This is the content of the modal.</p>
//         </div>
//       </Modal>
//     </div>
