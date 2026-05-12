// PCard.js
import React from 'react';
import { Card, Space } from 'antd';

const PCard = ({ code, price, qty }) => (
  <Space direction="vertical" size={16}>
  

    <Card title="Default size card" extra={<a href="#">More</a>} style={{ width: 300 }}>
      <h1>{code}</h1>
    </Card>

    <Card size="small" title="Small size card" extra={<a href="#">More</a>}  style={{ width: 300 }}>
      <h2>{price}</h2>
      <h2>{qty}</h2>
    </Card>
  </Space>
);

export default PCard;