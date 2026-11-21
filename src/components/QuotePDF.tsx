
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer';

interface QuotePDFProps {
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  businessName?: string;
  industry?: string;
  plan: string;
  goal: string;
  features: string[];
  aiEstimate: string;
  aiTimeline: string;
  aiPrice: string;

  pricing?: {
    basePrice: number;
    featureCost: number;
    regularPrice: number;
    discountPercentage: number;
    discountAmount: number;
    finalPrice: number;
    additionalFeatures: string[];
  };

  campaign?: {
    active: boolean;
    name: string;
  };
}

const formatUGX = (amount: number) =>
  `UGX ${amount.toLocaleString('en-UG')}`;

const styles = StyleSheet.create({
  page: {
    paddingTop: 38,
    paddingBottom: 75,
    paddingHorizontal: 42,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
    color: '#1a1a1a',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 18,
    marginBottom: 28,
    borderBottomWidth: 2,
    borderBottomColor: '#c56a4e',
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoContainer: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginRight: 12,
  },

  logoTop: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  logoBottom: {
    color: '#FFB800',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  companyName: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  tagline: {
    fontSize: 8,
    color: '#777777',
  },

  documentLabel: {
    fontSize: 9,
    color: '#c56a4e',
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 5,
  },

  documentDate: {
    fontSize: 8,
    color: '#777777',
    textAlign: 'right',
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  subtitle: {
    fontSize: 9,
    color: '#777777',
    marginBottom: 23,
    lineHeight: 1.5,
  },

  section: {
    marginBottom: 19,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#c56a4e',
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },

  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  detailItem: {
    width: '50%',
    marginBottom: 11,
    paddingRight: 10,
  },

  label: {
    fontSize: 8,
    color: '#888888',
    marginBottom: 4,
  },

  value: {
    fontSize: 9,
    color: '#222222',
  },

  paragraph: {
    fontSize: 9,
    lineHeight: 1.6,
    color: '#444444',
  },

  feature: {
    flexDirection: 'row',
    marginBottom: 6,
  },

  bullet: {
    fontSize: 9,
    color: '#c56a4e',
    marginRight: 7,
  },

  featureText: {
    fontSize: 9,
    color: '#444444',
    flex: 1,
  },

  packageBox: {
    backgroundColor: '#f7f5f0',
    padding: 12,
    borderRadius: 5,
    marginBottom: 15,
  },

  packageName: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  packageDescription: {
    fontSize: 8,
    color: '#777777',
  },

  pricingBox: {
    borderWidth: 1,
    borderColor: '#eeeeee',
    borderRadius: 6,
    padding: 15,
    marginTop: 5,
  },

  priceHeading: {
    fontSize: 9,
    color: '#777777',
    marginBottom: 7,
  },

  totalPrice: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  priceLabel: {
    fontSize: 9,
    color: '#666666',
  },

  priceValue: {
    fontSize: 9,
    color: '#222222',
  },

  discount: {
    color: '#23834b',
  },

  totalDivider: {
    borderTopWidth: 1,
    borderTopColor: '#dddddd',
    paddingTop: 9,
    marginTop: 3,
  },

  timeline: {
    backgroundColor: '#f7f5f0',
    padding: 12,
    borderRadius: 5,
    marginTop: 14,
  },

  timelineLabel: {
    fontSize: 8,
    color: '#777777',
    marginBottom: 5,
  },

  timelineValue: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  disclaimer: {
    fontSize: 8,
    color: '#777777',
    lineHeight: 1.5,
    marginTop: 18,
  },

  footer: {
    position: 'absolute',
    bottom: 25,
    left: 42,
    right: 42,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingTop: 10,
    textAlign: 'center',
  },

  footerText: {
    fontSize: 8,
    color: '#777777',
    marginBottom: 4,
    textAlign: 'center',
  },

  pageNumber: {
    fontSize: 7,
    color: '#aaaaaa',
    textAlign: 'right',
    marginTop: 4,
  },
});

export default function QuotePDF({
  clientName,
  clientEmail,
  clientPhone,
  businessName,
  industry,
  plan,
  goal,
  features,
  aiEstimate,
  aiTimeline,
  aiPrice,
  pricing,
  campaign,
}: QuotePDFProps) {
  const date = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Kampala',
  });

  return (
    <Document
      title={`Carlos Tech Project Proposal - ${clientName}`}
      author="Carlos Tech"
      subject="Custom Website and Software Project Proposal"
    >
      <Page size="A4" style={styles.page} wrap>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoTop}>CARLOS</Text>
              <Text style={styles.logoBottom}>TECH</Text>
            </View>

            <View>
              <Text style={styles.companyName}>IT SOLUTIONS</Text>
              <Text style={styles.tagline}>
                Build Smarter. Grow Faster.
              </Text>
            </View>
          </View>

          <View>
            <Text style={styles.documentLabel}>
              PROJECT PROPOSAL
            </Text>
            <Text style={styles.documentDate}>
              Prepared on {date}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>Your Project Proposal</Text>

        <Text style={styles.subtitle}>
          A tailored project outline and preliminary investment
          estimate based on the requirements you submitted.
        </Text>

        {/* CLIENT DETAILS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CLIENT INFORMATION</Text>

          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Text style={styles.label}>CLIENT NAME</Text>
              <Text style={styles.value}>{clientName}</Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.label}>EMAIL ADDRESS</Text>
              <Text style={styles.value}>{clientEmail}</Text>
            </View>

            {clientPhone ? (
              <View style={styles.detailItem}>
                <Text style={styles.label}>PHONE NUMBER</Text>
                <Text style={styles.value}>{clientPhone}</Text>
              </View>
            ) : null}

            {businessName ? (
              <View style={styles.detailItem}>
                <Text style={styles.label}>BUSINESS NAME</Text>
                <Text style={styles.value}>{businessName}</Text>
              </View>
            ) : null}

            {industry ? (
              <View style={styles.detailItem}>
                <Text style={styles.label}>INDUSTRY</Text>
                <Text style={styles.value}>{industry}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* PACKAGE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SELECTED PACKAGE</Text>

          <View style={styles.packageBox}>
            <Text style={styles.packageName}>{plan}</Text>
            <Text style={styles.packageDescription}>
              Selected service package for your project.
            </Text>
          </View>
        </View>

        {/* PROJECT GOAL */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PROJECT OBJECTIVE</Text>
          <Text style={styles.paragraph}>{goal}</Text>
        </View>

        {/* AI PROPOSAL */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PROPOSED SOLUTION</Text>
          <Text style={styles.paragraph}>{aiEstimate}</Text>
        </View>

        {/* FEATURES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PROJECT REQUIREMENTS</Text>

          {features.length > 0 ? (
            features.map((feature, index) => (
              <View style={styles.feature} key={index}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.paragraph}>
              Standard features included in the selected package.
            </Text>
          )}
        </View>

        {/* PRICING */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>ESTIMATED INVESTMENT</Text>

          <View style={styles.pricingBox}>
            <Text style={styles.priceHeading}>
              YOUR ESTIMATED PROJECT COST
            </Text>

            <Text style={styles.totalPrice}>{aiPrice}</Text>

            {pricing ? (
              <>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Base package</Text>
                  <Text style={styles.priceValue}>
                    {formatUGX(pricing.basePrice)}
                  </Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>
                    Additional features
                  </Text>
                  <Text style={styles.priceValue}>
                    {formatUGX(pricing.featureCost)}
                  </Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Subtotal</Text>
                  <Text style={styles.priceValue}>
                    {formatUGX(pricing.regularPrice)}
                  </Text>
                </View>

                {pricing.discountAmount > 0 ? (
                  <View style={styles.priceRow}>
                    <Text style={[styles.priceLabel, styles.discount]}>
                      {campaign?.name || 'Promotional discount'} (
                      {pricing.discountPercentage}%)
                    </Text>

                    <Text style={[styles.priceValue, styles.discount]}>
                      - {formatUGX(pricing.discountAmount)}
                    </Text>
                  </View>
                ) : null}

                <View style={[styles.priceRow, styles.totalDivider]}>
                  <Text style={styles.priceLabel}>
                    ESTIMATED TOTAL
                  </Text>

                  <Text style={styles.priceValue}>
                    {formatUGX(pricing.finalPrice)}
                  </Text>
                </View>
              </>
            ) : null}
          </View>

          <View style={styles.timeline}>
            <Text style={styles.timelineLabel}>
              ESTIMATED DEVELOPMENT TIMELINE
            </Text>
            <Text style={styles.timelineValue}>{aiTimeline}</Text>
          </View>
        </View>

        {/* DISCLAIMER */}
        <Text style={styles.disclaimer}>
          IMPORTANT: This document provides a preliminary estimate
          based on the information submitted. It is not a final
          invoice or binding contract. Final pricing, project scope
          and delivery timelines will be confirmed by Carlos Tech
          after reviewing your requirements and discussing the
          project with you. Development will begin only after
          agreement on the final quotation.
        </Text>

        {/* FOOTER */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            CARLOS TECH IT SOLUTIONS | Luzira, Kampala, Uganda
          </Text>

          <Text style={styles.footerText}>
            +256 755 045 225 | carlosdeuganda@gmail.com
          </Text>

          <Text style={styles.footerText}>
            carlosdeuganda.dev
          </Text>

          <Text
            style={styles.pageNumber}
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
            fixed
          />
        </View>

      </Page>
    </Document>
  );
}
