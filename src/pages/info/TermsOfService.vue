<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <q-page class="row justify-center q-pt-xl">
    <div class="flex column justify-center q-ma-auto">
      <section class="section q-pt-xl">
        <div class="container">
          <div class="container-fluid">
            <div class="section__head q-mb-xl q-pt-xl">
              <div class="section__title text-center">
                <h2 class="gradient-text">
                  {{t('routes.terms')}}
                </h2>
              </div>
            </div>

            <div class="section__main">
              <small>Last updated: May 1, 2026</small>

              <h3>1. Acceptance of Terms</h3>
              <p>By accessing or using SLAY (the “Service”), including its website and desktop applications (Windows, macOS, Linux), you agree to be bound by these Terms.</p>
              <p>If you do not agree, you must not use the Service.</p>
              <p>SLAY is an independent software service operated by its owner.</p>

              <h3>2. Description of Service</h3>
              <p>SLAY provides tools designed to enhance developer workflows, including but not limited to:</p>
              <ul>
                <li>command execution and automation;</li>
                <li>server connections (including SSH);</li>
                <li>credential storage and management.</li>
              </ul>
              <p>The Service may be modified, updated, or discontinued at any time.</p>

              <h3>3. Account Registration</h3>
              <p>To use the Service, you must create an account and provide accurate information, including your name and email address.</p>
              <p>You may also register or log in using third-party authentication providers (such as Google).</p>
              <p>You are responsible for:</p>
              <ul>
                <li>maintaining the confidentiality of your account;</li>
                <li>all activities that occur under your account.</li>
              </ul>

              <h3>4. Subscription, Cancellation and Refund Policy</h3>
              <p>Subscriptions</p>
              <p>Certain features of the Service require a paid subscription. Paid subscriptions are billed on a recurring basis and automatically renew unless cancelled.</p>
              <p>SLAY may offer a free trial period for new users. The free trial begins upon account registration and provides temporary access to the Service without payment.</p>
              <p>After the free trial period ends, continued access to the Service requires an active paid subscription.</p>
              <p>Subscription Lifecycle</p>
              <p>By purchasing a subscription, you agree that:</p>
              <ul>
                <li>your paid subscription begins after successful payment;</li>
                <li>subscriptions automatically renew at the end of each billing period unless cancelled;</li>
                <li>you must cancel your subscription before renewal to avoid additional charges.</li>
              </ul>
              <p>Cancellation</p>
              <p>You may cancel your subscription at any time through your account settings.</p>
              <p>Upon cancellation:</p>
              <ul>
                <li>your subscription will remain active until the end of the current billing period;</li>
                <li>your subscription will not renew for the next billing cycle.</li>
              </ul>
              <p>After the billing period ends, access to paid features will be revoked.</p>
              <p>Refund Policy</p>
              <p>We may offer refunds within 14 days of the initial payment, provided that the request is submitted within this period.</p>
              <p>Refunds:</p>
              <ul>
                <li>apply only to the first purchase of a subscription;</li>
                <li>do not apply to renewals, partial billing periods, or unused time.</li>
              </ul>
              <p>To request a refund, contact: <a href="mailto:info@slay-app.dev">info@slay-app.dev</a></p>
              <p>We reserve the right to deny refund requests that do not comply with this policy.</p>
              <p>Payment Processing</p>
              <p>All payments are processed by <a href="https://www.paddle.com/" target="_blank">Paddle</a>, which acts as the Merchant of Record.</p>
              <p>By making a purchase, you agree that:</p>
              <ul>
                <li>your payment is processed by Paddle and its partners;</li>
                <li>Paddle is responsible for billing, taxes (including VAT), and payment processing;</li>
                <li>charges may appear under Paddle’s name.</li>
              </ul>

              <h3>5. Security and User Responsibility</h3>
              <p>The Service allows storage of sensitive data, including passwords and access credentials.</p>
              <p>You acknowledge that:</p>
              <ul>
                <li>sensitive data is encrypted using industry-standard methods;</li>
                <li>access to such data is controlled by user credentials (e.g., master password);</li>
                <li>we do not have access to decrypted sensitive data.</li>
              </ul>
              <p>SSH private keys are not stored on our servers.</p>
              <p>The Service may store only references (e.g., local file paths) to keys located on your device.</p>
              <p>You are solely responsible for:</p>
              <ul>
                <li>securing your device and environment;</li>
                <li>protecting your credentials and master password.</li>
              </ul>
              <p>Loss of your master password may result in permanent loss of access to encrypted data.</p>

              <h3>6. Acceptable Use</h3>
              <p>You agree not to:</p>
              <ul>
                <li>use the Service for illegal activities;</li>
                <li>attempt to gain unauthorized access to systems or networks;</li>
                <li>exploit the Service for malicious or harmful purposes.</li>
              </ul>

              <h3>7. License Grant and Restrictions</h3>
              <p>License Grant</p>
              <p>We grant you a limited, non-exclusive, non-transferable, and revocable license to use the Service for personal or internal business purposes.</p>
              <p>Restrictions</p>
              <p>You may not:</p>
              <ul>
                <li>copy, modify, distribute, sell, or lease the Service;</li>
                <li>resell or sublicense the Service;</li>
                <li>reverse engineer or attempt to extract source code;</li>
                <li>use the Service to build a competing product;</li>
                <li>bypass security or usage restrictions;</li>
                <li>use the Service for unauthorized access to systems.</li>
              </ul>
              <p>We reserve all rights not expressly granted.</p>

              <h3>8. Service Availability</h3>
              <p>We do not guarantee that the Service will be:</p>
              <ul>
                <li>uninterrupted or continuously available;</li>
                <li>error-free or secure.</li>
              </ul>
              <p>The Service may be unavailable due to maintenance, technical issues, or factors beyond our control.</p>
              <p>Internet Dependency</p>
              <p>The Service requires an active internet connection.</p>
              <p>We are not responsible for issues caused by:</p>
              <ul>
                <li>connectivity problems;</li>
                <li>network failures;</li>
                <li>third-party infrastructure.</li>
              </ul>
              <p>Third-Party Systems</p>
              <p>Certain features (such as SSH connections) depend on external systems.</p>
              <p>We are not responsible for:</p>
              <ul>
                <li>availability or security of external servers;</li>
                <li>connection failures caused by user configuration.</li>
              </ul>

              <h3>9. Intellectual Property</h3>
              <p>All rights, title, and interest in the Service remain the property of SLAY.</p>

              <h3>10. Termination</h3>
              <p>We may suspend or terminate your access if:</p>
              <ul>
                <li>you violate these Terms;</li>
                <li>the Service is misused.</li>
              </ul>

              <h3>11. Disclaimer of Warranties</h3>
              <p>The Service is provided “as is” and “as available”.</p>
              <p>We make no warranties regarding reliability, availability, or suitability.</p>

              <h3>12. Limitation of Liability</h3>
              <p>We are not liable for:</p>
              <ul>
                <li>data loss;</li>
                <li>unauthorized access;</li>
                <li>damages resulting from use of the Service;</li>
                <li>issues related to stored credentials or SSH connections.</li>
              </ul>

              <h3>13. Governing Law</h3>
              <p>These Terms are governed by the laws of Ukraine.</p>

              <h3>14. Changes to Terms</h3>
              <p>We may update these Terms at any time.</p>
              <p>Continued use of the Service constitutes acceptance of the updated Terms.</p>

              <h3>15. Contact</h3>
              <p>For any questions, contact: <a href="mailto:info@slay-app.dev">info@slay-app.dev</a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
.section {
  &__main {
    h3 {
      font-size: 1.25rem;
      line-height: 120%;
      padding-top: 6px;
      margin-bottom: 12px;
    }
    p {
      font-size: 1rem;
      line-height: 110%;
      margin-bottom: 6px;
    }

    ul {
      padding-left: 16px;
      list-style-type: disc;
      font-size: 1rem;
      line-height: 110%;

      li {
        margin-bottom: 6px;
      }
    }

    small {
      display: block;
      margin-bottom: 24px;
      font-size: 0.8rem;
      line-height: 100%;
    }

    a {
      font-size: 1rem;
      line-height: 110%;
      color: #03d5ff;
    }
  }
}
</style>
