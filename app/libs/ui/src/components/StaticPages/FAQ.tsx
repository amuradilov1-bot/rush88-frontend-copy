import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Popular,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../index';

export const FAQ = () => {
  return (
    <div className="flex justify-between">
      <Tabs
        variant="dark"
        defaultValue={'t1'}
        direction="vertical"
        className="flex w-full items-start justify-between gap-7"
      >
        <TabsList className="bg-gradient-tertiary-100 w-66 min-w-50 shrink grow rounded-lg py-2">
          <TabsTrigger value="t1" className="items-start text-left">
            <span>Sign in/ Log in</span>
          </TabsTrigger>
          <TabsTrigger value="t2" className="items-start text-left">
            <span>Deposit And Withdrawals</span>
          </TabsTrigger>
          <TabsTrigger value="t3" className="items-start text-left">
            <span>Security</span>
          </TabsTrigger>
          <TabsTrigger value="t4" className="items-start text-left">
            <span>Games</span>
          </TabsTrigger>
          <TabsTrigger value="t5" className="items-start text-left">
            <span>Sports</span>
          </TabsTrigger>
          <TabsTrigger value="t6" className="items-start text-left">
            <span>Live Casino</span>
          </TabsTrigger>
        </TabsList>
        <div className="text-body-sm w-full min-w-150">
          <TabsContent value={'t1'} className="max-h-[80vh] overflow-auto">
            <Accordion
              variant="decorated"
              type="single"
              className="flex flex-col gap-2"
              collapsible
            >
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  <span className="flex gap-3">
                    <Popular className="text-primary-350" />
                    Sign in/ Log in
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Alias aliquid architecto autem blanditiis cupiditate, dolorem
                  ex, explicabo fugiat harum iste minus, molestiae
                  necessitatibus nesciunt quia sapiente temporibus unde
                  voluptate voluptatem.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  <span className="flex gap-3">
                    <Popular className="text-primary-350" />
                    Terms and Conditions
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Alias aliquid architecto autem blanditiis cupiditate, dolorem
                  ex, explicabo fugiat harum iste minus, molestiae
                  necessitatibus nesciunt quia sapiente temporibus unde
                  voluptate voluptatem.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
          <TabsContent value={'t2'} className="max-h-[80vh] overflow-auto">
            <h2 className="text-body-lg mb-3 text-white">Sign in/ Log in</h2>
            <p>
              This is the privacy and cookies policy (the “Policy”) of Nine
              Interactive Ltda (owner and operator of Rush88.com, “Rush88.com”),
              reg. no. 3-102-920184, a company incorporated under the laws of
              Costa Rica, having its registered address at Provincia de
              Puntarenas 06, Canton 11, Garabito, Jaco, 61101, Costa Rica. This
              Policy sets out how Rush88.com will manage your personal
              information which we collect as a result of your membership of
              Rush 88, your use of our Services via our Websites or whenever we
              otherwise deal with you and the policy for the use of cookies
              while users visit the Websites. We are committed to ensuring that
              the personal information we collect about you is protected and is
              used, stored and disclosed in accordance with the Privacy Act and
              this Policy.
            </p>
            <ol>
              <li>
                1. Website Use
                <p>
                  In using the Website, you agree to be bound by the terms of
                  this Policy. Rush88.com may review the Policy periodically and
                  reserves the right to change the Policy at any time at its
                  discretion by posting such changes on the Website. Changes
                  will be effective immediately when posted on the Website. Your
                  continued use of the Website following posting will constitute
                  your acceptance of those changes. This Policy will not apply
                  to websites which are linked to the Website and over which
                  Rush88.com has no control. See Section 13 of this Policy for
                  further details on external links and websites.
                </p>
              </li>
              <li>
                2. Definitions
                <p>
                  In this Policy, the following terms have the meanings given
                  below:
                </p>
                <p>
                  “Member” means a member of Rush88.com or any managed
                  sub-domain.
                </p>
                <p>
                  “Personal Information” means personal information about the
                  users of the Rush88.com Website and includes:
                </p>
                <ul className="list-disc pl-7">
                  <li>Name</li>
                  <li>Email Address</li>
                  <li>Personally Submitted Preferences</li>
                  <li>Date of Birth</li>
                  <li>Country of Citizenship</li>
                  <li>Physical Address</li>
                  <li>Identification Number</li>
                  <li>Government Issued Identification</li>
                  <li>Location Data</li>
                  <li>Device Information</li>
                  <li>IP Address</li>
                  <li>
                    Data related to the use of our Services and products as
                    deposits, withdraws, wagers, VIP status, Affiliate ID, among
                    others
                  </li>
                  <li>
                    Data related to the enforcement of our Terms of Service and
                    policies. For further details, please refer to the relevant
                    documents, which can be accessed here:
                  </li>
                  <li>Terms and Conditions</li>
                  <li>AML Policy</li>
                </ul>
                <p className="mb-5">
                  “Services” means any services provided by Rush88.com to its
                  user, whether via the Websites or otherwise.
                </p>
                <p>
                  “Website” means https://Rush88.com/and any page or Website
                  under the &#39;Rush88.com&#39; brand including any mobile
                  phone or tablet applications that are owned and/or operated by
                  us.
                </p>
              </li>
              <li>
                3. Personal Information
                <p>
                  Rush88.com collects, or may collect, Personal Information
                  through methods including:
                </p>
                <ul className="list-disc pl-7">
                  <li>Data input during account registration processes</li>
                  <li>Communications with Customers</li>
                  <li>
                    Data provided or created when you use our Services and
                    products
                  </li>
                  <li>
                    From third-party data providers, in accordance with the
                    terms set forth in this Policy, in our Terms of Service, or
                    in our other policies
                  </li>
                </ul>
              </li>
              <li>
                4. Data Processing Purposes
                <p>
                  Rush88.com will process your Personal Information only by
                  lawful and fair means and not in an intrusive way to operate
                  its business as a licensed online wagering bookmaker for the
                  following purposes:
                </p>
                <ul className="list-disc pl-7">
                  <li>For know-your-customer (“KYC”) identity verification.</li>
                  <li>
                    If you wish to subscribe to Rush88.com&#39;s marketing
                    communications.
                  </li>
                  <li>To process your application to become a Member.</li>
                  <li>To provide and improve services to you as a Member.</li>
                  <li>
                    To identify you as a Member and authenticate your identity
                    for security purposes and to comply with our legal
                    obligations.
                  </li>
                  <li>To maintain your Member account.</li>
                  <li>
                    To upgrade and enhance your experience within the Website or
                    over the telephone, or to tailor or develop information,
                    services or products to suit your needs which may include
                    market research and conducting promotions.
                  </li>
                  <li>
                    To tell you about our products or services that we think may
                    be of interest to you by communicating with you via email,
                    SMS or telephone.
                  </li>
                  <li>
                    To create aggregate data about Members through demographic
                    profiling, statistical analysis of the database to provide
                    to potential and existing stakeholders, and to allow for
                    more efficient operation of Rush88.com’s business.
                  </li>
                  <li>To respond to your questions, comments, or requests.</li>
                  <li>
                    To determine Members&#39; liability to pay goods and
                    services tax and other taxes where applicable.
                  </li>
                  <li>
                    To comply with Rush88.com’s contractual, legal, and
                    statutory obligations.
                  </li>
                  <li>
                    For taking appropriate action if Rush88.com has reason to
                    suspect that unlawful activity or misconduct of a serious
                    nature has been, is being or may be engaged in that relates
                    to our functions and activities.
                  </li>
                  <li>To establish, exercise or defend any legal claims.</li>
                </ul>
              </li>
            </ol>
          </TabsContent>
          <TabsContent value={'t3'} className="max-h-[80vh] overflow-auto">
            <h2 className="text-body-lg mb-3 text-white">Some title</h2>
            <p>
              This is the privacy and cookies policy (the “Policy”) of Nine
              Interactive Ltda (owner and operator of Rush88.com, “Rush88.com”),
              reg. no. 3-102-920184, a company incorporated under the laws of
              Costa Rica, having its registered address at Provincia de
              Puntarenas 06, Canton 11, Garabito, Jaco, 61101, Costa Rica. This
              Policy sets out how Rush88.com will manage your personal
              information which we collect as a result of your membership of
              Rush 88, your use of our Services via our Websites or whenever we
              otherwise deal with you and the policy for the use of cookies
              while users visit the Websites. We are committed to ensuring that
              the personal information we collect about you is protected and is
              used, stored and disclosed in accordance with the Privacy Act and
              this Policy.
            </p>
            <ol>
              <li>
                1. Website Use
                <p>
                  In using the Website, you agree to be bound by the terms of
                  this Policy. Rush88.com may review the Policy periodically and
                  reserves the right to change the Policy at any time at its
                  discretion by posting such changes on the Website. Changes
                  will be effective immediately when posted on the Website. Your
                  continued use of the Website following posting will constitute
                  your acceptance of those changes. This Policy will not apply
                  to websites which are linked to the Website and over which
                  Rush88.com has no control. See Section 13 of this Policy for
                  further details on external links and websites.
                </p>
              </li>
              <li>
                2. Definitions
                <p>
                  In this Policy, the following terms have the meanings given
                  below:
                </p>
                <p>
                  “Member” means a member of Rush88.com or any managed
                  sub-domain.
                </p>
                <p>
                  “Personal Information” means personal information about the
                  users of the Rush88.com Website and includes:
                </p>
                <ul className="list-disc pl-7">
                  <li>Name</li>
                  <li>Email Address</li>
                  <li>Personally Submitted Preferences</li>
                  <li>Date of Birth</li>
                  <li>Country of Citizenship</li>
                  <li>Physical Address</li>
                  <li>Identification Number</li>
                  <li>Government Issued Identification</li>
                  <li>Location Data</li>
                  <li>Device Information</li>
                  <li>IP Address</li>
                  <li>
                    Data related to the use of our Services and products as
                    deposits, withdraws, wagers, VIP status, Affiliate ID, among
                    others
                  </li>
                  <li>
                    Data related to the enforcement of our Terms of Service and
                    policies. For further details, please refer to the relevant
                    documents, which can be accessed here:
                  </li>
                  <li>Terms and Conditions</li>
                  <li>AML Policy</li>
                </ul>
                <p className="mb-5">
                  “Services” means any services provided by Rush88.com to its
                  user, whether via the Websites or otherwise.
                </p>
                <p>
                  “Website” means https://Rush88.com/and any page or Website
                  under the &#39;Rush88.com&#39; brand including any mobile
                  phone or tablet applications that are owned and/or operated by
                  us.
                </p>
              </li>
              <li>
                3. Personal Information
                <p>
                  Rush88.com collects, or may collect, Personal Information
                  through methods including:
                </p>
                <ul className="list-disc pl-7">
                  <li>Data input during account registration processes</li>
                  <li>Communications with Customers</li>
                  <li>
                    Data provided or created when you use our Services and
                    products
                  </li>
                  <li>
                    From third-party data providers, in accordance with the
                    terms set forth in this Policy, in our Terms of Service, or
                    in our other policies
                  </li>
                </ul>
              </li>
              <li>
                4. Data Processing Purposes
                <p>
                  Rush88.com will process your Personal Information only by
                  lawful and fair means and not in an intrusive way to operate
                  its business as a licensed online wagering bookmaker for the
                  following purposes:
                </p>
                <ul className="list-disc pl-7">
                  <li>For know-your-customer (“KYC”) identity verification.</li>
                  <li>
                    If you wish to subscribe to Rush88.com&#39;s marketing
                    communications.
                  </li>
                  <li>To process your application to become a Member.</li>
                  <li>To provide and improve services to you as a Member.</li>
                  <li>
                    To identify you as a Member and authenticate your identity
                    for security purposes and to comply with our legal
                    obligations.
                  </li>
                  <li>To maintain your Member account.</li>
                  <li>
                    To upgrade and enhance your experience within the Website or
                    over the telephone, or to tailor or develop information,
                    services or products to suit your needs which may include
                    market research and conducting promotions.
                  </li>
                  <li>
                    To tell you about our products or services that we think may
                    be of interest to you by communicating with you via email,
                    SMS or telephone.
                  </li>
                  <li>
                    To create aggregate data about Members through demographic
                    profiling, statistical analysis of the database to provide
                    to potential and existing stakeholders, and to allow for
                    more efficient operation of Rush88.com’s business.
                  </li>
                  <li>To respond to your questions, comments, or requests.</li>
                  <li>
                    To determine Members&#39; liability to pay goods and
                    services tax and other taxes where applicable.
                  </li>
                  <li>
                    To comply with Rush88.com’s contractual, legal, and
                    statutory obligations.
                  </li>
                  <li>
                    For taking appropriate action if Rush88.com has reason to
                    suspect that unlawful activity or misconduct of a serious
                    nature has been, is being or may be engaged in that relates
                    to our functions and activities.
                  </li>
                  <li>To establish, exercise or defend any legal claims.</li>
                </ul>
              </li>
            </ol>
          </TabsContent>
          <TabsContent value={'t4'} className="max-h-[80vh] overflow-auto">
            <h2 className="text-body-lg mb-3 text-white">Some title 2</h2>
            <p>
              This is the privacy and cookies policy (the “Policy”) of Nine
              Interactive Ltda (owner and operator of Rush88.com, “Rush88.com”),
              reg. no. 3-102-920184, a company incorporated under the laws of
              Costa Rica, having its registered address at Provincia de
              Puntarenas 06, Canton 11, Garabito, Jaco, 61101, Costa Rica. This
              Policy sets out how Rush88.com will manage your personal
              information which we collect as a result of your membership of
              Rush 88, your use of our Services via our Websites or whenever we
              otherwise deal with you and the policy for the use of cookies
              while users visit the Websites. We are committed to ensuring that
              the personal information we collect about you is protected and is
              used, stored and disclosed in accordance with the Privacy Act and
              this Policy.
            </p>
            <ol>
              <li>
                1. Website Use
                <p>
                  In using the Website, you agree to be bound by the terms of
                  this Policy. Rush88.com may review the Policy periodically and
                  reserves the right to change the Policy at any time at its
                  discretion by posting such changes on the Website. Changes
                  will be effective immediately when posted on the Website. Your
                  continued use of the Website following posting will constitute
                  your acceptance of those changes. This Policy will not apply
                  to websites which are linked to the Website and over which
                  Rush88.com has no control. See Section 13 of this Policy for
                  further details on external links and websites.
                </p>
              </li>
              <li>
                2. Definitions
                <p>
                  In this Policy, the following terms have the meanings given
                  below:
                </p>
                <p>
                  “Member” means a member of Rush88.com or any managed
                  sub-domain.
                </p>
                <p>
                  “Personal Information” means personal information about the
                  users of the Rush88.com Website and includes:
                </p>
                <ul className="list-disc pl-7">
                  <li>Name</li>
                  <li>Email Address</li>
                  <li>Personally Submitted Preferences</li>
                  <li>Date of Birth</li>
                  <li>Country of Citizenship</li>
                  <li>Physical Address</li>
                  <li>Identification Number</li>
                  <li>Government Issued Identification</li>
                  <li>Location Data</li>
                  <li>Device Information</li>
                  <li>IP Address</li>
                  <li>
                    Data related to the use of our Services and products as
                    deposits, withdraws, wagers, VIP status, Affiliate ID, among
                    others
                  </li>
                  <li>
                    Data related to the enforcement of our Terms of Service and
                    policies. For further details, please refer to the relevant
                    documents, which can be accessed here:
                  </li>
                  <li>Terms and Conditions</li>
                  <li>AML Policy</li>
                </ul>
                <p className="mb-5">
                  “Services” means any services provided by Rush88.com to its
                  user, whether via the Websites or otherwise.
                </p>
                <p>
                  “Website” means https://Rush88.com/and any page or Website
                  under the &#39;Rush88.com&#39; brand including any mobile
                  phone or tablet applications that are owned and/or operated by
                  us.
                </p>
              </li>
              <li>
                3. Personal Information
                <p>
                  Rush88.com collects, or may collect, Personal Information
                  through methods including:
                </p>
                <ul className="list-disc pl-7">
                  <li>Data input during account registration processes</li>
                  <li>Communications with Customers</li>
                  <li>
                    Data provided or created when you use our Services and
                    products
                  </li>
                  <li>
                    From third-party data providers, in accordance with the
                    terms set forth in this Policy, in our Terms of Service, or
                    in our other policies
                  </li>
                </ul>
              </li>
              <li>
                4. Data Processing Purposes
                <p>
                  Rush88.com will process your Personal Information only by
                  lawful and fair means and not in an intrusive way to operate
                  its business as a licensed online wagering bookmaker for the
                  following purposes:
                </p>
                <ul className="list-disc pl-7">
                  <li>For know-your-customer (“KYC”) identity verification.</li>
                  <li>
                    If you wish to subscribe to Rush88.com&#39;s marketing
                    communications.
                  </li>
                  <li>To process your application to become a Member.</li>
                  <li>To provide and improve services to you as a Member.</li>
                  <li>
                    To identify you as a Member and authenticate your identity
                    for security purposes and to comply with our legal
                    obligations.
                  </li>
                  <li>To maintain your Member account.</li>
                  <li>
                    To upgrade and enhance your experience within the Website or
                    over the telephone, or to tailor or develop information,
                    services or products to suit your needs which may include
                    market research and conducting promotions.
                  </li>
                  <li>
                    To tell you about our products or services that we think may
                    be of interest to you by communicating with you via email,
                    SMS or telephone.
                  </li>
                  <li>
                    To create aggregate data about Members through demographic
                    profiling, statistical analysis of the database to provide
                    to potential and existing stakeholders, and to allow for
                    more efficient operation of Rush88.com’s business.
                  </li>
                  <li>To respond to your questions, comments, or requests.</li>
                  <li>
                    To determine Members&#39; liability to pay goods and
                    services tax and other taxes where applicable.
                  </li>
                  <li>
                    To comply with Rush88.com’s contractual, legal, and
                    statutory obligations.
                  </li>
                  <li>
                    For taking appropriate action if Rush88.com has reason to
                    suspect that unlawful activity or misconduct of a serious
                    nature has been, is being or may be engaged in that relates
                    to our functions and activities.
                  </li>
                  <li>To establish, exercise or defend any legal claims.</li>
                </ul>
              </li>
            </ol>
          </TabsContent>
          <TabsContent value={'t5'} className="max-h-[80vh] overflow-auto">
            <h2 className="text-body-lg mb-3 text-white">Some title 3</h2>
            <p>
              This is the privacy and cookies policy (the “Policy”) of Nine
              Interactive Ltda (owner and operator of Rush88.com, “Rush88.com”),
              reg. no. 3-102-920184, a company incorporated under the laws of
              Costa Rica, having its registered address at Provincia de
              Puntarenas 06, Canton 11, Garabito, Jaco, 61101, Costa Rica. This
              Policy sets out how Rush88.com will manage your personal
              information which we collect as a result of your membership of
              Rush 88, your use of our Services via our Websites or whenever we
              otherwise deal with you and the policy for the use of cookies
              while users visit the Websites. We are committed to ensuring that
              the personal information we collect about you is protected and is
              used, stored and disclosed in accordance with the Privacy Act and
              this Policy.
            </p>
            <ol>
              <li>
                1. Website Use
                <p>
                  In using the Website, you agree to be bound by the terms of
                  this Policy. Rush88.com may review the Policy periodically and
                  reserves the right to change the Policy at any time at its
                  discretion by posting such changes on the Website. Changes
                  will be effective immediately when posted on the Website. Your
                  continued use of the Website following posting will constitute
                  your acceptance of those changes. This Policy will not apply
                  to websites which are linked to the Website and over which
                  Rush88.com has no control. See Section 13 of this Policy for
                  further details on external links and websites.
                </p>
              </li>
              <li>
                2. Definitions
                <p>
                  In this Policy, the following terms have the meanings given
                  below:
                </p>
                <p>
                  “Member” means a member of Rush88.com or any managed
                  sub-domain.
                </p>
                <p>
                  “Personal Information” means personal information about the
                  users of the Rush88.com Website and includes:
                </p>
                <ul className="list-disc pl-7">
                  <li>Name</li>
                  <li>Email Address</li>
                  <li>Personally Submitted Preferences</li>
                  <li>Date of Birth</li>
                  <li>Country of Citizenship</li>
                  <li>Physical Address</li>
                  <li>Identification Number</li>
                  <li>Government Issued Identification</li>
                  <li>Location Data</li>
                  <li>Device Information</li>
                  <li>IP Address</li>
                  <li>
                    Data related to the use of our Services and products as
                    deposits, withdraws, wagers, VIP status, Affiliate ID, among
                    others
                  </li>
                  <li>
                    Data related to the enforcement of our Terms of Service and
                    policies. For further details, please refer to the relevant
                    documents, which can be accessed here:
                  </li>
                  <li>Terms and Conditions</li>
                  <li>AML Policy</li>
                </ul>
                <p className="mb-5">
                  “Services” means any services provided by Rush88.com to its
                  user, whether via the Websites or otherwise.
                </p>
                <p>
                  “Website” means https://Rush88.com/and any page or Website
                  under the &#39;Rush88.com&#39; brand including any mobile
                  phone or tablet applications that are owned and/or operated by
                  us.
                </p>
              </li>
              <li>
                3. Personal Information
                <p>
                  Rush88.com collects, or may collect, Personal Information
                  through methods including:
                </p>
                <ul className="list-disc pl-7">
                  <li>Data input during account registration processes</li>
                  <li>Communications with Customers</li>
                  <li>
                    Data provided or created when you use our Services and
                    products
                  </li>
                  <li>
                    From third-party data providers, in accordance with the
                    terms set forth in this Policy, in our Terms of Service, or
                    in our other policies
                  </li>
                </ul>
              </li>
              <li>
                4. Data Processing Purposes
                <p>
                  Rush88.com will process your Personal Information only by
                  lawful and fair means and not in an intrusive way to operate
                  its business as a licensed online wagering bookmaker for the
                  following purposes:
                </p>
                <ul className="list-disc pl-7">
                  <li>For know-your-customer (“KYC”) identity verification.</li>
                  <li>
                    If you wish to subscribe to Rush88.com&#39;s marketing
                    communications.
                  </li>
                  <li>To process your application to become a Member.</li>
                  <li>To provide and improve services to you as a Member.</li>
                  <li>
                    To identify you as a Member and authenticate your identity
                    for security purposes and to comply with our legal
                    obligations.
                  </li>
                  <li>To maintain your Member account.</li>
                  <li>
                    To upgrade and enhance your experience within the Website or
                    over the telephone, or to tailor or develop information,
                    services or products to suit your needs which may include
                    market research and conducting promotions.
                  </li>
                  <li>
                    To tell you about our products or services that we think may
                    be of interest to you by communicating with you via email,
                    SMS or telephone.
                  </li>
                  <li>
                    To create aggregate data about Members through demographic
                    profiling, statistical analysis of the database to provide
                    to potential and existing stakeholders, and to allow for
                    more efficient operation of Rush88.com’s business.
                  </li>
                  <li>To respond to your questions, comments, or requests.</li>
                  <li>
                    To determine Members&#39; liability to pay goods and
                    services tax and other taxes where applicable.
                  </li>
                  <li>
                    To comply with Rush88.com’s contractual, legal, and
                    statutory obligations.
                  </li>
                  <li>
                    For taking appropriate action if Rush88.com has reason to
                    suspect that unlawful activity or misconduct of a serious
                    nature has been, is being or may be engaged in that relates
                    to our functions and activities.
                  </li>
                  <li>To establish, exercise or defend any legal claims.</li>
                </ul>
              </li>
            </ol>
          </TabsContent>
          <TabsContent value={'t6'} className="max-h-[80vh] overflow-auto">
            <h2 className="text-body-lg mb-3 text-white">Some title 4</h2>
            <p>
              This is the privacy and cookies policy (the “Policy”) of Nine
              Interactive Ltda (owner and operator of Rush88.com, “Rush88.com”),
              reg. no. 3-102-920184, a company incorporated under the laws of
              Costa Rica, having its registered address at Provincia de
              Puntarenas 06, Canton 11, Garabito, Jaco, 61101, Costa Rica. This
              Policy sets out how Rush88.com will manage your personal
              information which we collect as a result of your membership of
              Rush 88, your use of our Services via our Websites or whenever we
              otherwise deal with you and the policy for the use of cookies
              while users visit the Websites. We are committed to ensuring that
              the personal information we collect about you is protected and is
              used, stored and disclosed in accordance with the Privacy Act and
              this Policy.
            </p>
            <ol>
              <li>
                1. Website Use
                <p>
                  In using the Website, you agree to be bound by the terms of
                  this Policy. Rush88.com may review the Policy periodically and
                  reserves the right to change the Policy at any time at its
                  discretion by posting such changes on the Website. Changes
                  will be effective immediately when posted on the Website. Your
                  continued use of the Website following posting will constitute
                  your acceptance of those changes. This Policy will not apply
                  to websites which are linked to the Website and over which
                  Rush88.com has no control. See Section 13 of this Policy for
                  further details on external links and websites.
                </p>
              </li>
              <li>
                2. Definitions
                <p>
                  In this Policy, the following terms have the meanings given
                  below:
                </p>
                <p>
                  “Member” means a member of Rush88.com or any managed
                  sub-domain.
                </p>
                <p>
                  “Personal Information” means personal information about the
                  users of the Rush88.com Website and includes:
                </p>
                <ul className="list-disc pl-7">
                  <li>Name</li>
                  <li>Email Address</li>
                  <li>Personally Submitted Preferences</li>
                  <li>Date of Birth</li>
                  <li>Country of Citizenship</li>
                  <li>Physical Address</li>
                  <li>Identification Number</li>
                  <li>Government Issued Identification</li>
                  <li>Location Data</li>
                  <li>Device Information</li>
                  <li>IP Address</li>
                  <li>
                    Data related to the use of our Services and products as
                    deposits, withdraws, wagers, VIP status, Affiliate ID, among
                    others
                  </li>
                  <li>
                    Data related to the enforcement of our Terms of Service and
                    policies. For further details, please refer to the relevant
                    documents, which can be accessed here:
                  </li>
                  <li>Terms and Conditions</li>
                  <li>AML Policy</li>
                </ul>
                <p className="mb-5">
                  “Services” means any services provided by Rush88.com to its
                  user, whether via the Websites or otherwise.
                </p>
                <p>
                  “Website” means https://Rush88.com/and any page or Website
                  under the &#39;Rush88.com&#39; brand including any mobile
                  phone or tablet applications that are owned and/or operated by
                  us.
                </p>
              </li>
              <li>
                3. Personal Information
                <p>
                  Rush88.com collects, or may collect, Personal Information
                  through methods including:
                </p>
                <ul className="list-disc pl-7">
                  <li>Data input during account registration processes</li>
                  <li>Communications with Customers</li>
                  <li>
                    Data provided or created when you use our Services and
                    products
                  </li>
                  <li>
                    From third-party data providers, in accordance with the
                    terms set forth in this Policy, in our Terms of Service, or
                    in our other policies
                  </li>
                </ul>
              </li>
              <li>
                4. Data Processing Purposes
                <p>
                  Rush88.com will process your Personal Information only by
                  lawful and fair means and not in an intrusive way to operate
                  its business as a licensed online wagering bookmaker for the
                  following purposes:
                </p>
                <ul className="list-disc pl-7">
                  <li>For know-your-customer (“KYC”) identity verification.</li>
                  <li>
                    If you wish to subscribe to Rush88.com&#39;s marketing
                    communications.
                  </li>
                  <li>To process your application to become a Member.</li>
                  <li>To provide and improve services to you as a Member.</li>
                  <li>
                    To identify you as a Member and authenticate your identity
                    for security purposes and to comply with our legal
                    obligations.
                  </li>
                  <li>To maintain your Member account.</li>
                  <li>
                    To upgrade and enhance your experience within the Website or
                    over the telephone, or to tailor or develop information,
                    services or products to suit your needs which may include
                    market research and conducting promotions.
                  </li>
                  <li>
                    To tell you about our products or services that we think may
                    be of interest to you by communicating with you via email,
                    SMS or telephone.
                  </li>
                  <li>
                    To create aggregate data about Members through demographic
                    profiling, statistical analysis of the database to provide
                    to potential and existing stakeholders, and to allow for
                    more efficient operation of Rush88.com’s business.
                  </li>
                  <li>To respond to your questions, comments, or requests.</li>
                  <li>
                    To determine Members&#39; liability to pay goods and
                    services tax and other taxes where applicable.
                  </li>
                  <li>
                    To comply with Rush88.com’s contractual, legal, and
                    statutory obligations.
                  </li>
                  <li>
                    For taking appropriate action if Rush88.com has reason to
                    suspect that unlawful activity or misconduct of a serious
                    nature has been, is being or may be engaged in that relates
                    to our functions and activities.
                  </li>
                  <li>To establish, exercise or defend any legal claims.</li>
                </ul>
              </li>
            </ol>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};
