import React, { useState } from "react";
import { Modal, Input } from "antd";

const PasswordReset = ({ open, onClose, user, resetPasswordRequest }) => {
  const [newPassword, setNewPassword] = useState("");
  return (
    <Modal
      title="Réinitialiser le mot de passe"
      visible={open}
      onCancel={onClose}
      onOk={() => {
        resetPasswordRequest(user.user_id, newPassword, onClose);
      }}
      okText="Valider"
    >
      Veuillez entrer le nouveau mot de passe pour l'utilisateur{" "}
      <strong>{user.email}</strong> :
      <div style={{ marginTop: 12 }}>
        <Input
          placeholder="Nouveau mot de passe"
          type="password"
          autoComplete="new-password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </div>
    </Modal>
  );
};

export default PasswordReset;
