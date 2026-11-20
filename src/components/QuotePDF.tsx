import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 40, borderBottom: '2px solid #c56a4e', paddingBottom: 20 },
  
  // Custom Text-Based Logo for PDF
  logoContainer: { backgroundColor: '#1a1a1a', padding: 10, borderRadius: 4, marginRight: 15 },
  logoTextTop: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  logoTextBottom: { color: '#FFB800', fontSize: 12, fontWeight: 'bold', letterSpacing: 2 },
  
  headerText: { marginLeft: 10 },
  tagline: { fontSize: 10, color: '#6b6b6b', marginTop: 4 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a' },
  row: { flexDirection: 'row', marginBottom: 10 },
  label: { width: 120, fontSize: 12, color: '#6b6b6b' },
  value: { fontSize: 12, color: '#1a1a1a', flex: 1 },
  packageBox: { backgroundColor: '#f7f5f0', padding: 20, borderRadius: 8, marginTop: 20, marginBottom: 20 },
  packageTitle: { fontSize: 18, fontWeight: 'bold', color: '#c56a4e', marginBottom: 10 },
  price: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 15 },
  feature: { fontSize: 11, color: '#1a1a1a', marginBottom: 6 },
  footer: { position: 'absolute', bottom: 40, left: 40, right: 40, borderTop: '1px solid #e5e5e5', paddingTop: 20, textAlign: 'center' },
  footerText: { fontSize: 10, color: '#6b6b6b', marginBottom: 4 }
});

interface QuotePDFProps {
  clientName: string;
  clientEmail: string;
  packageName: string;
  price: string;
  features: string[];
}

export default function QuotePDF({ clientName, clientEmail, packageName, price, features }: QuotePDFProps) {
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* Header with custom text logo */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoTextTop}>CARLOS</Text>
            <Text style={styles.logoTextBottom}>TECH</Text>
          </View>
          <View style={styles.headerText}>
            <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' }}>IT SOLUTIONS</Text>
            <Text style={styles.tagline}>Your Vision + Our Tech = Real Results</Text>
          </View>
        </View>

        <Text style={styles.title}>Project Quotation</Text>

        {/* Client Details */}
        <View style={styles.row}>
          <Text style={styles.label}>Prepared For:</Text>
          <Text style={styles.value}>{clientName}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{clientEmail}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{date}</Text>
        </View>

        {/* Package Details */}
        <View style={styles.packageBox}>
          <Text style={styles.packageTitle}>{packageName} Package</Text>
          <Text style={styles.price}>{price}</Text>
          
          <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 8 }}>What's Included:</Text>
          {features.map((feature, i) => (
            <Text key={i} style={styles.feature}>• {feature}</Text>
          ))}
        </View>

        <Text style={{ fontSize: 10, color: '#6b6b6b', marginTop: 20 }}>
          * Note: Ongoing hosting and maintenance is billed at UGX 30,000/month after the first year.
          This quote is valid for 30 days from the date above.
        </Text>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>CARLOS TECH IT SOLUTIONS</Text>
          <Text style={styles.footerText}>Plot 29 Portobell Road, Luzira · Kampala, Uganda</Text>
          <Text style={styles.footerText}>+256 755 045 225 · carlosdeuganda@gmail.com</Text>
        </View>

      </Page>
    </Document>
  );
  }
