import styles from './Heading.module.css';

export function Heading({children, attr, attr2}) {
  console.log(children, attr, attr2);
  return <h1 className={styles.cyan}>{children}</h1>;
}
