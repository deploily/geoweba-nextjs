"use client";

import { Box, Container, Typography, Link } from "@mui/material";

const WaveSection = ({
    children,
    bgColor = "#E8F0E4",
}: {
    children: React.ReactNode;
    bgColor?: string;
}) => {
    return (
        <Box
            sx={{
                position: "relative",
                py: { xs: 6, md: 10 },
                backgroundColor: bgColor,
                overflow: "hidden",
            }}
        >
            {/* Top Wave */}
            <Box
                sx={{
                    position: "absolute",
                    top: "-120px",
                    left: "-10%",
                    width: "60%",
                    height: "220px",
                    backgroundColor: bgColor,
                    borderRadius: "50%",
                    zIndex: 0,
                }}
            />

            {/* Bottom Wave */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: "-120px",
                    right: "-10%",
                    width: "60%",
                    height: "220px",
                    backgroundColor: bgColor,
                    borderRadius: "50%",
                    zIndex: 0,
                }}
            />

            <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
                {children}
            </Container>
        </Box>
    );
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <Typography
        variant="h4"
        sx={{
            fontWeight: 700,
            mb: 2,
            color: "#1F2A37",
            fontSize: { xs: "1.6rem", md: "2rem" },
        }}
    >
        {children}
    </Typography>
);

const Paragraph = ({ children }: { children: React.ReactNode }) => (
    <Typography
        variant="body1"
        sx={{
            mb: 2,
            lineHeight: 1.8,
            color: "#374151",
            fontSize: { xs: "0.95rem", md: "1.05rem" },
        }}
    >
        {children}
    </Typography>
);

export default function AboutPage() {
    return (
        <Box>
            {/* About Geoweba */}
            <WaveSection>
                <SectionTitle>About Geoweba</SectionTitle>

                <Paragraph>
                    Location Intelligence is an emerging application of the geospatial
                    industry. It allows professionals, with minimum expertise in GIS
                    technologies, and from different business domains (finance, disaster
                    management, retail, health) to use spatial analysis tools and
                    algorithms to solve their day-to-day problems efficiently.
                </Paragraph>

                <Paragraph>
                    Location Intelligence platforms provide location analytics to
                    identify the relationship between objects based on their physical
                    locations and enable users to visualize trends on maps and graphics to
                    optimize business opportunities.
                </Paragraph>

                <Paragraph>
                    Noticing a lack in geospatial technologies adoption by businesses in
                    Algeria, TransformaTek undertakes the development and deployment of a
                    cloud-based location intelligence platform that simplifies the
                    ingestion, management, visualization, and analysis of open and
                    homemade spatial datasets.
                </Paragraph>

                <Paragraph>
                    The resulting agile-built platform, Geoweba, developed using many
                    open-source components, envisions disrupting the Algerian consulting
                    market by making location-enabled business analysis available online
                    anytime.
                </Paragraph>

                <SectionTitle>Business Model</SectionTitle>

                <Paragraph>
                    The main goal behind developing Geoweba and making it freely available
                    online is to demonstrate the high skill level of the TransformaTek
                    team and its ability to architect, deploy, and maintain a cloud-based
                    solution built entirely on open-source components.
                </Paragraph>

                <Paragraph>
                    In Algeria and many developing countries, financial resources are
                    limited—particularly in foreign currency required to purchase
                    proprietary software licenses and support. Businesses and government
                    agencies can leverage open-source software and data to digitize their
                    core processes at lower cost with the help of local actors like
                    TransformaTek.
                </Paragraph>

                <Paragraph>
                    Nevertheless, the value proposition of Geoweba meets the requirements
                    of many users, especially entrepreneurs with limited resources or
                    investors who wish to experiment with scenarios and select the most
                    viable project ideas.
                </Paragraph>

                <Paragraph>
                    As the platform’s user base grows, it will open perspectives for
                    targeted advertising and tailored solutions that meet specific user
                    needs.
                </Paragraph>

            {/* About TransformaTek */}
                <SectionTitle>About TransformaTek</SectionTitle>

                <Paragraph>
                    SARL TransformaTek is a company based in Ain Temouchent in the
                    northwest of Algeria, working toward the large-scale adoption of
                    location intelligence technologies by small businesses. Our mission
                    is to develop community-driven platforms to democratize access to open
                    geospatial datasets and build useful business use cases.
                </Paragraph>

                <Paragraph>
                    <strong>Our values:</strong> Openness, Use-case driven, Community
                    empowerment.
                </Paragraph>

                <SectionTitle>Terms and Conditions</SectionTitle>

                <Paragraph>
                    Data layers available in Geoweba are provided under a Creative
                    Commons Attribution 4.0 International License (CC BY 4.0), which can
                    be accessed{" "}
                    <Link
                        href="https://creativecommons.org/licenses/by/4.0/"
                        target="_blank"
                        rel="noopener"
                        underline="hover"
                    >
                        here
                    </Link>
                    .
                </Paragraph>

                <Typography
                    sx={{
                        fontWeight: 600,
                        mt: 2,
                        color: "#1F2937",
                    }}
                >
                    TRANSFORMATEK DISCLAIMS ALL WARRANTIES OF ANY KIND RELATED TO THE
                    PROVISION OF THE DATA LAYERS.
                </Typography>

                <SectionTitle >Contact</SectionTitle>

                <Paragraph>
                    You have a question or a comment, please{" "}
                    <Link href="/contact" underline="hover">
                        contact us
                    </Link>{" "}
                    or reach out via social media.
                </Paragraph>
            </WaveSection>
        </Box>
    );
}