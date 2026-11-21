import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, borderBottom: '2px solid #c56a4e', paddingBottom: 15 },
  logoContainer: { backgroundColor: '#1a1a1a', padding: 10, borderRadius: 4, marginRight: 15 },
  logoTextTop: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  logoTextBottom: { color: '#FFB800', fontSize: 12, fontWeight: 'bold', letterSpacing: 2 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a' },
  row: { flexDirection: 'row', marginBottom: 8 },
  label: { width: 120, fontSize: 11, color: '#6b6b6b' },
  value: { fontSize: 11, color: '#1a1a1a', flex: 1 },
  section: { marginTop: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#c56a4e', marginBottom: 8, borderBottom: '1px solid #eee', paddingBottom: 4 },
  text: { fontSize: 11, color: '#1a1a1a', lineHeight: 1.5, marginBottom: 6 },
  box: { backgroundColor: '#f7f5f0', padding: 15, borderRadius: 6, marginTop: 20 },
  price: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a', marginTop: 5 },
  footer: { position: 'absolute', bottom: 30, left: 40, right: 40, borderTop: '1px solid #e5e5e5', paddingTop: 15, textAlign: 'center' },
  footerText: { fontSize: 9, color: '#6b6b6b', marginBottom: 3 }
});

// 👇 Added plan, goal, and features to the interface
interface QuotePDFProps {
  clientName: string;
  clientEmail: string;
  plan: string;
  goal: string;
  features: string[];
  aiEstimate: string;
  aiTimeline: string;
  aiPrice: string;
}

// 👇 Added plan, goal, and features to the component parameters
export default function QuotePDF({ clientName, clientEmail, plan, goal, features, aiEstimate, aiTimeline, aiPrice }: QuotePDFProps) {
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoTextTop}>CARLOS</Text>
            <Text style={styles.logoTextBottom}>TECH</Text>
          </View>
          <View>
            <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>IT SOLUTIONS</Text>
            <Text style={{ fontSize: 9, color: '#6b6b6b' }}>Build Smarter. Grow Faster.</Text>
          </View>
        </View>

        <Text style={styles.title}>Custom Project Proposal</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Prepared For:</Text>
          <Text style={styles.value}>{clientName} ({clientEmail})</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Package:</Text>
          <Text style={styles.value}>{plan}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{date}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Goal</Text>
          <Text style={styles.text}>{goal}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Scope & Strategy</Text>
          <Text style={styles.text}>{aiEstimate}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Requested Features</Text>
          {features.length > 0 ? (
            features.map((f, i) => (
              <Text key={i} style={styles.text}>• {f}</Text>
            ))
          ) : (
            <Text style={styles.text}>Standard features included in the {plan} package.</Text>
          )}
        </View>

        <View style={styles.box}>
          <Text style={{ fontSize: 10, color: '#6b6b6b' }}>Based on your requirements, the estimated investment is:</Text>
          <Text style={styles.price}>{aiPrice}</Text>
          <Text style={{ fontSize: 10, color: '#6b6b6b', marginTop: 8 }}>Estimated Timeline: {aiTimeline}</Text>
        </View>

        <Text style={{ fontSize: 9, color: '#999', marginTop: 20 }}>
          * Disclaimer: This is an automated AI estimate based on standard requirements. Final pricing and timelines are subject to a manual review by Carlos Tech before a contract is signed.
        </Text>

        <View style={styles.footer}>
          <Text style={styles.footerText}>CARLOS TECH IT SOLUTIONS | Plot 29 Portobell Road, Luzira, Kampala</Text>
          <Text style={styles.footerText}>+256 755 045 225 | carlosdeuganda@gmail.com | carlosdeuganda.dev</Text>
        </View>

      </Page>
    </Document>
  );
        }
