import QRCode from "react-qr-code";

function Scanner() {
  return (
    <QRCode
      value="http:// 10.205.28.146:5173/"
      size={60}
    />
  );
}

export default Scanner;