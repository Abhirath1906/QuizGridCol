
"use client"
import { Layout, Row, Col } from "antd";

const { Header } = Layout


export default function Home() {
  return (
    <div>

      <Layout style={{backgroundColor:"black",padding:"30px"}}>



          <Row gutter={50}>
            <Col span={6}>
              <div style={{fontWeight:"bold",fontSize:"30px",backgroundColor:"lightgrey",textAlign:"center",
                borderRadius:"10px"}}>
                <h1>MENU</h1>
              </div>
            </Col>
            <Col span={12}>
              <div  style={{fontWeight:"bold",fontSize:"30px",backgroundColor:"lightgrey",textAlign:"center",
                borderRadius:"10px"
              }}>
                <h1>CONTENT</h1>
              </div>
            </Col>
            <Col span={6}>
              <div  style={{fontWeight:"bold",fontSize:"30px",backgroundColor:"lightgrey",textAlign:"center",
                borderRadius:"10px"
              }}>
                <h1>SIDEBAR</h1>
              </div>
            </Col>
          </Row>



      </Layout>

      <h2 style={{ fontSize: "80px", display: "flex", justifyContent: "center", marginTop: "200px" }}>Grid Basic</h2>


    </div>
  );
}
